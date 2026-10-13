import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ApiStepsItem } from '../../playback/models/api-steps-item.model';

@Injectable({ providedIn: 'root' })
export class AdminStepsApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/api/admin/steps`;

  list(): Observable<ApiStepsItem[]> { return this.http.get<ApiStepsItem[]>(this.baseUrl); }

  createSampleLink(id: string): Observable<{ url: string; expiresUtc: string }> {
    return this.http.post<{ url: string; expiresUtc: string }>(`${this.baseUrl}/${encodeURIComponent(id)}/sample-link`, {});
  }
}
