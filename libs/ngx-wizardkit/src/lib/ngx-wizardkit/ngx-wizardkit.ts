import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'wizard-root',
  imports: [],
  templateUrl: './ngx-wizardkit.html',
  styleUrl: './ngx-wizardkit.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxWizardkit {}
