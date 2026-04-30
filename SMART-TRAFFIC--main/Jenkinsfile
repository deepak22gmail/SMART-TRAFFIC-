pipeline {
    agent any

    stages {
        stage('Clone Code') {
            steps {
                git 'https://github.com/deepak22gmail/SMART-TRAFFIC-.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t smart-traffic-app .'
            }
        }

        stage('Run Container') {
            steps {
                sh 'docker run -d -p 3000:3000 smart-traffic-app'
            }
        }
    }
}