pipeline {
    agent any

    environment {
        CRYPTO_SECRET = credentials('CRYPTO_SECRET')
        CRYPTO_SALT   = credentials('CRYPTO_SALT')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test ecommerce.spec.js'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, ecommerce.log', allowEmptyArchive: true
            allure includeProperties: false, jdk: '', results: [[path: 'allure-results']]
        }
    }
}