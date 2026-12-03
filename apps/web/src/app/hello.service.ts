import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import type { HelloResponse } from "@hello/contracts";

@Injectable({
    providedIn: "root"
})
export class HelloService {
    private readonly http = inject(HttpClient);

    getHello(): Observable<HelloResponse> {
        return this.http.get<HelloResponse>("/api/hello");
    }
}
