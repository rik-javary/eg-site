
import {ConfigService} from "@nestjs/config";
import {DataSource, DataSourceOptions, ObjectLiteral, Repository} from "typeorm";

function dataSourceOptions (configService: ConfigService): DataSourceOptions {
  return {
    type: `postgres`,
    host: configService.get <string> (`dbms.host`),
    port: configService.get <number> (`dbms.port`),
    username: configService.get <string> (`dbms.user`),
    password: configService.get <string> (`dbms.word`),
    database: configService.get <string> (`dbms.base`)
  };
};

export async function dropDatabase (configService: ConfigService): Promise <void> {
  const dataSource = await new DataSource (dataSourceOptions (configService)).initialize ();
  await dataSource.dropDatabase ();
  await dataSource.destroy ();
}

export async function truncateWithFreshIdentity <T extends ObjectLiteral> (repository: Repository <T>): Promise <void> {
  await repository.query (`TRUNCATE TABLE "${repository.metadata.tableName}" RESTART IDENTITY`);
}
