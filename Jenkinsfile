pipeline {
    agent any

   environment {
        BASE_URL = 'https://www.demoblaze.com/'
    
   TEST_USERNAME='parihar.dipanshu01@gmail.com'
    TEST_PASSWORD = credentials('Test@123')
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
                bat 'npx playwright test'
            }
        }
    }

    post {
        always {
            //for Report             
                publishHTML([
    allowMissing: false,
    alwaysLinkToLastBuild: true,
    keepAll: true,
    reportDir: 'playwright-report',
    reportFiles: 'index.html',
    reportName: 'Playwright Report',
    useWrapperFileDirectly: true
])
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**',
                             allowEmptyArchive: true
        }
    }
}