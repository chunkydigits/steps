import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import { PublicStepsApiService } from './public-steps-api.service';

describe('PublicStepsApiService sample endpoints', () => {
  let service: PublicStepsApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), PublicStepsApiService],
    });
    service = TestBed.inject(PublicStepsApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads a sample without requiring a public creator path', () => {
    service.getSample('sample-token').subscribe((item) => expect(item.id).toBe('steps_1'));

    const request = http.expectOne((req) => req.url.endsWith('/api/samples/sample-token'));
    expect(request.request.method).toBe('GET');
    request.flush({ id: 'steps_1' });
  });

  it('posts the linked TikTok account when claiming a sample', () => {
    service.claimSample('sample-token', 'platform_1').subscribe((item) => expect(item.id).toBe('steps_1'));

    const request = http.expectOne((req) => req.url.endsWith('/api/samples/sample-token/claim'));
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ linkedPlatformAccountId: 'platform_1' });
    request.flush({ id: 'steps_1' });
  });
});
