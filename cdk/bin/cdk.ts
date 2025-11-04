#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { ProductApiStack110420251712 } from '../lib/cdk-stack';

const app = new cdk.App();
new ProductApiStack110420251712(app, 'ProductApiStack110420251712', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
