import { TestBed } from '@angular/core/testing';

import { PdfQaService } from './pdf-qa.service';

describe('PdfQaService', () => {
  let service: PdfQaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PdfQaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
