import { Test, TestingModule } from '@nestjs/testing';
import { getConnectionToken } from '@nestjs/mongoose';
import { AppController } from '../app.controller';
import { AppService } from '../app.service';
import { FlixTubeDynamicDbService } from '@flix-tube/dynamic-db';

jest.mock('globby', () => ({
  __esModule: true,
  default: { globby: jest.fn() },
  globby: jest.fn(),
}));

describe('AppController', () => {
  let app: TestingModule;

  beforeAll(async () => {
    app = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        {
          provide: getConnectionToken(),
          useValue: { readyState: 1 },
        },
        {
          provide: FlixTubeDynamicDbService,
          useValue: {
            getCollection: jest.fn(),
            dropCollection: jest.fn(),
            dropDatabase: jest.fn(),
          },
        },
      ],
    }).compile();
  });

  describe('getData', () => {
    it('should return "Hello API"', () => {
      const appController = app.get<AppController>(AppController);
      expect(appController.getData()).toEqual({ message: 'Hello API' });
    });
  });
});
