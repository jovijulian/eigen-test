import { Model } from 'objection';
import knex from 'knex';
import config from './knexfile';

const knexConnection = knex(config.development);

Model.knex(knexConnection);

console.log('Objection.js configured with Knex.');

export { Model, knexConnection };