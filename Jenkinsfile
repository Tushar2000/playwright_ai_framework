pipeline {
  agent any

  options {
    timestamps()
  }

  parameters {
    choice(
      name: 'TEST_SUITE',
      choices: [
        'test:e2e',
        'test:master',
        'test:sanity',
        'test:regression',
        'test:api',
        'test:web',
        'test:datadriven',
        'test:db'
      ],
      description: 'Select the test suite to run'
    )
    choice(
      name: 'BROWSER',
      choices: ['chromium', 'firefox', 'webkit'],
      description: 'Select the browser for tests'
    )
    choice(
      name: 'MODE',
      choices: ['headless', 'headed'],
      description: 'Run tests in headless or headed mode'
    )
    string(
      name: 'EMAIL_RECIPIENTS',
      defaultValue: '',
      description: 'Optional build notification recipients; leave blank to disable email'
    )
  }

  environment {
    NODE_ENV = 'test'
    CI = '1'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Prepare test environment') {
      steps {
        withCredentials([file(credentialsId: 'playwright-test-env', variable: 'TEST_ENV_FILE')]) {
          powershell 'Copy-Item -LiteralPath $env:TEST_ENV_FILE -Destination .env -Force'
        }
      }
    }

    stage('Install dependencies') {
      steps {
        powershell 'npm ci'
      }
    }

    stage('Install Playwright browser') {
      steps {
        powershell "npx playwright install ${params.BROWSER}"
      }
    }

    stage('Run Playwright tests') {
      steps {
        withEnv(["PLAYWRIGHT_BROWSER=${params.BROWSER}"]) {
          powershell "npm run ${params.TEST_SUITE} -- --project=${params.BROWSER} ${params.MODE == 'headed' ? '--headed' : ''}"
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'reports/**,custom-report/**,allure-results/**,test-results/**', allowEmptyArchive: true
      junit testResults: 'reports/results.xml', allowEmptyResults: true
      allure includeProperties: false, results: [[path: 'allure-results']]
      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'reports',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])
      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'custom-report',
        reportFiles: '*.html',
        reportName: 'Custom Test Report'
      ])
      script {
        if (params.EMAIL_RECIPIENTS?.trim()) {
          emailext(
            subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
            body: """
              <h2>Playwright Test Execution Report</h2>
              <p><b>Job:</b> ${env.JOB_NAME}</p>
              <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
              <p><b>Status:</b> ${currentBuild.currentResult}</p>
              <p><b>Test Suite:</b> ${params.TEST_SUITE}</p>
              <p><b>Browser:</b> ${params.BROWSER}</p>
              <p>
                <a href="${env.BUILD_URL}">Open Jenkins Build</a> |
                <a href="${env.BUILD_URL}Playwright_20HTML_20Report">Open Playwright HTML Report</a> |
                <a href="${env.BUILD_URL}Custom_20Test_20Report">Open Custom Test Report</a>
              </p>
            """,
            to: params.EMAIL_RECIPIENTS,
            mimeType: 'text/html'
          )
        }
      }
      powershell 'Remove-Item -LiteralPath .env -Force -ErrorAction SilentlyContinue'
    }

    success {
      powershell 'Remove-Item -LiteralPath allure-results -Recurse -Force -ErrorAction SilentlyContinue'
    }
  }
}
