'use client';
import { useEffect, useState } from 'react';
import type { Card } from '../api/endpoints';
import ConfirmDialog from './ConfirmDialog';
import IssueTypeIcon from './IssueTypeIcon';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useLanguage } from '../hooks/useLanguage';
import { toPlainLine } from '../utils/summaryFormat';

type Props = {
  open: boolean;
  cards: Card[];
  // The card being moved (the button is disabled meanwhile)
  movingId: string | null;
  onClose: () => void;
  onConfirm: (card: Card) => void;
};

// Pick a backlog card to move to the board ("Move to board" in the navbar on the backlog page)
export default function MoveToBoardDialog({ open, cards, movingId, onClose, onConfirm }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const { t } = useLanguage();

  // The first card, every time the dialog opens
  useEffect(() => {
    if (open) setSelected(cards[0]?._id ?? null);
    // Only when the dialog opens: if the list changes meanwhile the choice must not jump
  }, [open]);

  const card = cards.find((c) => c._id === selected);

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      title={t('Move to board')}
      description={t('The card goes to the first list and is assigned to you.')}
      confirmLabel={t('Move to board')}
      confirmVariant="default"
      confirmDisabled={!card || movingId !== null}
      // Closed after the server's response (BacklogList), so an error shows with the dialog open
      closeOnConfirm={false}
      onConfirm={() => card && onConfirm(card)}
    >
      <Select value={selected ?? ''} onValueChange={setSelected}>
        <SelectTrigger aria-label={t('Card to move')} className="w-full font-medium text-jira-text">
          <SelectValue placeholder={t('The backlog is empty.')} />
        </SelectTrigger>
        <SelectContent position="popper" className="font-jira text-jira-text">
          {cards.map((c) =>
            c._id ? (
              <SelectItem key={c._id} value={c._id}>
                <IssueTypeIcon type={c.type} />
                <span className="shrink-0 text-xs font-semibold uppercase text-jira-secondary">{c.productId}</span>
                <span className="truncate">{toPlainLine(c.comment)}</span>
              </SelectItem>
            ) : null,
          )}
        </SelectContent>
      </Select>
    </ConfirmDialog>
  );
}
