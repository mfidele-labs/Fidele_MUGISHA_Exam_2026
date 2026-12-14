pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Automated Testing') {
            steps {
                sh 'npm test'
            }
        }

        stage('Security Scan') {
            steps {
                sh 'npm audit --audit-level=critical || true'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t bmi-calculator:latest .'
            }
        }

        stage('Kubernetes Deployment') {
            steps {
                echo 'Kubernetes deployment stage configured'
            }
        }
    }
}
