// src/pages.controller.ts
import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AppService } from './app.service.js';
import { renderFolderPage } from '../views/folder.view.js';
import { escapeHtml, renderPage } from '../views/renderer.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  private sendHtml(res: Response, html: string) {
      res.type('text/html; charset=utf-8').send(html);
  }

  @Get()
  home(@Res() res: Response) {
      const data = this.appService.getHello();
      this.sendHtml(res, renderPage({
          title: 'Accueil',
          activePath: '/',
          content: `<div class="carte"><p>${escapeHtml(data)}</p></div>`,
      }));
  }

  @Get('folder')
  folder(@Res() res: Response) {
      const data = this.appService.getFolder();
      this.sendHtml(res, renderFolderPage(data));
    }
}
