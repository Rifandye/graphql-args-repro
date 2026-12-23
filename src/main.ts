import 'reflect-metadata';
import { ApolloDriver, type ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Args, GraphQLModule, Query, Resolver } from '@nestjs/graphql';

const sortSchema = !process.argv.includes('--no-sort');

const typeDefs = `
  type Query {
    users(teamId: ID!, search: String): String
  }
`;

@Resolver()
class UsersResolver {
  @Query()
  users(@Args('teamId') teamId: string, @Args('search') search?: string) {
    return `${teamId} ${search}`;
  }
}

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      typeDefs,
      sortSchema,
      definitions: { path: 'generated/graphql.ts', outputAs: 'class' },
    }),
  ],
  providers: [UsersResolver],
})
class AppModule {}

const app = await NestFactory.create(AppModule, { logger: ['error'] });
await app.init();
await app.close();
