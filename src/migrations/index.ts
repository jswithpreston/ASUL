import * as migration_20261218_154637_initial from './20261218_154637_initial';
import * as migration_20261219_073458_admissions_template from './20261219_073458_admissions_template';

export const migrations = [
  {
    up: migration_20261218_154637_initial.up,
    down: migration_20261218_154637_initial.down,
    name: '20261218_154637_initial',
  },
  {
    up: migration_20261219_073458_admissions_template.up,
    down: migration_20261219_073458_admissions_template.down,
    name: '20261219_073458_admissions_template'
  },
];
