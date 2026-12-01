'use client';
import { useEffect, useState } from 'react';
import { HEADER_TITLE_MAX_LENGTH } from '../../utils/boardLayout';
import ConfirmDialog from '../../components/ConfirmDialog';
import { Input } from '../../components/ui/input';
import { useLanguage } from '../../hooks/useLanguage';

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: (title: string) => void;
};

// Admin: name a new list, added at the end of the board ("Create column" in the navbar)
export default function CreateListDialog({ open, onClose, onConfirm }: Props) {
  const [title, setTitle] = useState('');
  const { t } = useLanguage();

  // An empty name every time the dialog opens
  useEffect(() => {
    if (open) setTitle('');
  }, [open]);

  const canCreate = title.trim().length > 0;

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      title={t('Create column')}
      description={t('The list is added at the end of the board for everyone.')}
      confirmLabel={t('Create')}
      confirmVariant="default"
      confirmDisabled={!canCreate}
      // Closed after the server's response (useColumnActions), so an error shows with the dialog open
      closeOnConfirm={false}
      onConfirm={() => canCreate && onConfirm(title)}
    >
      <Input
        autoFocus
        aria-label={t('List name')}
        placeholder={t('Enter list name…')}
        maxLength={HEADER_TITLE_MAX_LENGTH}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && canCreate) {
            e.preventDefault();
            onConfirm(title);
          }
        }}
        autoComplete="off"
        className="bg-white text-jira-text"
      />
    </ConfirmDialog>
  );
}
