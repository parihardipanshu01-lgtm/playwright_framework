
pipeline {
    agent any

    environment {
        BASE_URL = 'https://www.demoblaze.com/'
          TEST_USERNAME = credentials('TEST_USERNAME')
    TEST_PASSWORD = credentials('TEST_PASSWORD')
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Getting project from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'node -v'
                bat 'npm -v'
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                withCredentials([
                    string(credentialsId: 'TEST_USERNAME', variable: 'TEST_USERNAME'),
                    string(credentialsId: 'TEST_PASSWORD', variable: 'TEST_PASSWORD')
                ]) {
                    bat 'npx playwright test'
                }
            }

            post {
                always {
                    script {
                        if (fileExists('playwright-report/index.html')) {
                            publishHTML(target: [
                                allowMissing: true,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'playwright-report',
                                reportFiles: 'index.html',
                                reportName: 'Playwright Report'
                            ])
                        } else {
                            echo 'Playwright HTML report was not generated'
                        }

                        archiveArtifacts(
                            artifacts: 'playwright-report/**, test-results/**',
                            allowEmptyArchive: true
                        )
                    }
                }
            }
        }
    }

    post {
        always {
            echo 'Playwright Jenkins pipeline execution completed'
        }
    }
}
