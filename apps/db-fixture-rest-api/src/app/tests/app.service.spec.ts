import { Test } from '@nestjs/testing';
import { getConnectionToken } from '@nestjs/mongoose';
import { AppService } from '../app.service';

jest.mock('globby', () => ({
  __esModule: true,
  default: { globby: jest.fn() },
  globby: jest.fn(),
}));

describe('AppService', () => {
  let service: AppService;

  beforeAll(async () => {
    const app = await Test.createTestingModule({
      providers: [
        AppService,
        {
          provide: getConnectionToken(),
          useValue: { readyState: 1 },
        },
      ],
    }).compile();

    service = app.get<AppService>(AppService);
  });

  describe('getData', () => {
    it('should return "Hello API"', () => {
      expect(service.getData()).toEqual({ message: 'Hello API' });
    });
  });
});
