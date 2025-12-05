import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Work {
  id_works: number;
  emp_id: number;
  store_id: number;
}

@Injectable({
  providedIn: 'root'
})
export class WorksService {
  private apiUrl = 'http://192.168.1.105:3000/works'; // 👈 IP de PC-1
  //private apiUrl = 'http://localhost:3000/works';

  constructor(private http: HttpClient) {}

  getWorks(): Observable<Work[]> {
    return this.http.get<Work[]>(this.apiUrl);
  }

  addWork(work: Work): Observable<Work> {
    return this.http.post<Work>(this.apiUrl, work);
  }
}
