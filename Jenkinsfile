
pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    stages {

        stage('Branch Information') {
            steps {
                echo "Branch: ${env.BRANCH_NAME}"
            }
        }

        stage('Run Tests') {
            steps {
                bat 'node --test app.test.js'
            }
        }

        stage('Feature Validation') {
            when {
                anyOf {
                    branch pattern: 'feature/**', comparator: 'GLOB'
                    changeRequest()
                }
            }
            steps {
                bat 'node --check app.js'
                echo 'Feature or PR validation successful'
            }
        }

        stage('Development') {
            when {
                branch 'develop'
            }
            steps {
                bat 'node --check app.js'
                echo 'Development checks successful'
            }
        }

        stage('Build Docker Image') {
            when {
                branch 'staging'
            }
            steps {
                bat 'docker build -t task1-app:staging .'
            }
        }

        stage('Deploy to Staging') {
            when {
                branch 'staging'
            }
            steps {
                script {
                    bat(
                        script: 'docker rm -f task1-staging',
                        returnStatus: true
                    )
                }

                bat 'docker run -d --name task1-staging -p 127.0.0.1:8081:3000 task1-app:staging'
            }
        }

        stage('Main Release') {
            when {
                branch 'main'
            }
            steps {
                archiveArtifacts artifacts: 'app.js,Dockerfile'
                echo 'Release completed'
            }
        }
    }

    post {
        success {
            echo 'Pipeline successful'
        }
        failure {
            echo 'Pipeline failed'
        }
    }
}
