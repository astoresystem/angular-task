import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'inArrayPipe',
  pure: true
})
export class InArrayPipe implements PipeTransform {
  transform(array: any[], element: any): boolean {
      return (array.indexOf(element) > -1)
  }
}

