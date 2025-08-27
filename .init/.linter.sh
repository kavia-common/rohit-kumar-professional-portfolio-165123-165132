#!/bin/bash
cd /home/kavia/workspace/code-generation/rohit-kumar-professional-portfolio-165123-165132/portfolio_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

