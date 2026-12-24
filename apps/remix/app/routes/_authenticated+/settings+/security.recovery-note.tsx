import { Button } from '@documenso/ui/primitives/button';
import { Label } from '@documenso/ui/primitives/label';
import { Textarea } from '@documenso/ui/primitives/textarea';
import { useToast } from '@documenso/ui/primitives/use-toast';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useEffect, useState } from 'react';
import { z } from 'zod';

import { SettingsHeader } from '~/components/general/settings-header';
import { appMetaTags } from '~/utils/meta';

const RECOVERY_NOTE_KEY = 'documenso.recovery-note';

const ZRecoveryNoteSchema = z.object({ text: z.string() });

export function meta() {
  return appMetaTags(msg`Recovery note`);
}

export default function SettingsSecurityRecoveryNote() {
  const { _ } = useLingui();
  const { toast } = useToast();

  const [note, setNote] = useState('');

  useEffect(() => {
    setNote(window.localStorage.getItem(RECOVERY_NOTE_KEY) ?? '');
  }, []);

  const onSave = () => {
    try {
      const { text } = ZRecoveryNoteSchema.parse(JSON.parse(note));

      window.localStorage.setItem(RECOVERY_NOTE_KEY, JSON.stringify({ text: text.trim(), savedAt: Date.now() }));

      toast({
        title: _(msg`Recovery note saved`),
        description: _(msg`The note is kept on this device only.`),
      });
    } catch {
      toast({
        title: _(msg`Something went wrong`),
        description: _(msg`The recovery note could not be saved. Please try again later.`),
        variant: 'destructive',
      });
    }
  };

  return (
    <div>
      <SettingsHeader
        title={_(msg`Recovery note`)}
        subtitle={_(msg`Write down where your recovery codes are stored. Never write the codes themselves here.`)}
      />

      <div className="flex max-w-xl flex-col gap-y-4">
        <Label htmlFor="recovery-note">
          <Trans>Where are your recovery codes?</Trans>
        </Label>

        <Textarea id="recovery-note" value={note} onChange={(event) => setNote(event.target.value)} />

        <Button className="self-start" disabled={note.trim().length === 0} onClick={onSave}>
          <Trans>Save note</Trans>
        </Button>
      </div>
    </div>
  );
}
