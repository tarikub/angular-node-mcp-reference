import { Component, inject, signal } from "@angular/core";
import { HelloService } from "./hello.service";
import type { HelloResponse } from "@hello/contracts";

@Component({
    selector: "app-root",
    standalone: true,
    templateUrl: "./app.html"
})
export class App {
    private readonly helloService = inject(HelloService);

    readonly response = signal<HelloResponse | null>(null);
    readonly error = signal<string | null>(null);
    readonly loading = signal(false);

    loadHello(): void {
        this.loading.set(true);
        this.error.set(null);

        this.helloService.getHello().subscribe({
            next: result => {
                this.response.set(result);
                this.loading.set(false);
            },
            error: () => {
                this.error.set("Unable to connect to the server.");
                this.loading.set(false);
            }
        });
    }
}

