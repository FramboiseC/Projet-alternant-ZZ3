import { Injectable } from '@nestjs/common';
import { FolderData } from '../views/folder.view.js';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getFolder(): FolderData{
    return {
      firstName: 'Camille',
      lastName: 'Dupont',
      pdfs: [
        { title: 'Contrat.pdf', url: '/fichiers/contrat.pdf' },
        { title: 'Facture.pdf', url: '/fichiers/facture.pdf' },
      ],
    };
  }
}
