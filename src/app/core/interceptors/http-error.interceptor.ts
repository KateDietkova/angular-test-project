import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Unexpected error';

      if (error.status === 0) {
        message = 'Network error – server is unreachable';
      } else if (error.status === 404 && req.url.includes('assets/')) {
        message = 'Mock data file not found';
      } else if (error.status >= 400 && error.status < 500) {
        message = error.error?.message ?? 'Request error';
      } else if (error.status >= 500) {
        message = 'Server error. Please try again later.';
      }

      snackBar.open(message, 'Close', {
        duration: 5000,
        horizontalPosition: 'right',
        panelClass: ['error-snackbar'],
      });

      return throwError(() => error);
    }),
  );
};
