pipeline {
    agent any

    tools {
        nodejs 'nodejs-24'
    }

    parameters {
        choice(name: 'TARGET_ENV', choices: ['development', 'staging'], description: 'Select target environment')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Show Context') {
            steps {
                echo "Branch: ${env.BRANCH_NAME}"
                echo "Selected environment: ${params.TARGET_ENV}"
                sh 'node -v'
                sh 'npm -v'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Prepare Reports Folder') {
            steps {
                sh 'mkdir -p reports'
            }
        }

        stage('Run API Automation') {
            steps {
                script {
                    if (params.TARGET_ENV == 'staging') {
                        sh 'npm run test:report:staging'
                    } else {
                        sh 'npm run test:report:dev'
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'reports/*', fingerprint: true
        }
        success {
            echo 'Mocha Chai Axios API automation executed successfully.'
        }
        failure {
            echo 'Mocha Chai Axios API automation failed.'
        }
    }
}