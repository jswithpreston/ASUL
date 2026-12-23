import * as migration_20261218_154637_initial from './20261218_154637_initial';
import * as migration_20261219_073458_admissions_template from './20261219_073458_admissions_template';
import * as migration_20261223_134623_download_tracking from './20261223_134623_download_tracking';

export const migrations = [
  {
    up: migration_20261218_154637_initial.up,
    down: migration_20261218_154637_initial.down,
    name: '20261218_154637_initial',
  },
  {
    up: migration_20261219_073458_admissions_template.up,
    down: migration_20261219_073458_admissions_template.down,
    name: '20261219_073458_admissions_template',
  },
  {
    up: migration_20261223_134623_download_tracking.up,
    down: migration_20261223_134623_download_tracking.down,
    name: '20261223_134623_download_tracking'
  },
];
