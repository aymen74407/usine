import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class UsineStatutAbidiAymenInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        // Si liste
        if (Array.isArray(data)) {
          return data.map((u) => (u?.statut === true ? u : { nom: u?.nom }));
        }
        // Si objet
        return data?.statut === true ? data : { nom: data?.nom };
      }),
    );
  }
}
