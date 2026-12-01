#Base image with playwright
FROM mcr.microsoft.com/playwright:v1.65.1-noble

#sets working dorectory
WORKDIR /app

#copy dependencies
COPY package*.json ./

#install project dependencies
RUN npm ci

#copt the rest of the project source
COPY . .

ENV CI=true

ENV PLAYWWRIGHT_BROWSERS_PATH=/ms-playwright

RUN chmod +x /app/docker-entrypoint.sh

ENTRYPOINT ["/app/docker-entrypoint.sh"]
#CMD ["npm", "run", "test:master"]
CMD ["all"]