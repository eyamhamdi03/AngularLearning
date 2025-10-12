import { Pipe, PipeTransform } from '@angular/core';
import { IMAGE_PATH } from '../config/cvs.config';
@Pipe({
  name: 'defaultImage',
})
export class DefaultImagePipe implements PipeTransform {
  transform(path: string): string {
    const cleanPath = path?.trim();

    const finalPath = cleanPath ? `${IMAGE_PATH}${cleanPath}` : `${IMAGE_PATH}profile.png`;

    return finalPath;
  }
}
