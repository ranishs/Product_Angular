import { HttpInterceptorFn } from '@angular/common/http';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const apiURL = " https://localhost:7221/api/product";

  const modifiedRequest = req.clone({
    setHeaders: {
      'Content-Type': 'application/json'
    
    },
    
    url:`${apiURL}${req.url}`
  })
  return next(modifiedRequest);
};
