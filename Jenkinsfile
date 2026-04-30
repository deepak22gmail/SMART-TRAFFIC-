pipeline {
    agent any

    stages {

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t smart-traffic-app .'
            }
        }

        stage('Stop Old Container') {
            steps {
                bat 'docker stop smart-traffic-container || exit 0'
                bat 'docker rm smart-traffic-container || exit 0'
            }
        }

        stage('Run Container') {
            steps {
                bat 'docker run -d -p 3000:3000 --name smart-traffic-container smart-traffic-app'
            }
        }
    }
}