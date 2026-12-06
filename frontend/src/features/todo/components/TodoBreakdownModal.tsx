import {
  Alert,
  Button,
  Group,
  Loader,
  Modal,
  Paper,
  Stack,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import type { TodoTree, SubtaskDraft, SubtaskProposal } from "../types";

type TodoBreakdownModalProps = {
  opened: boolean;
  onClose: () => void;
  onExitTransitionEnd: () => void;
  onRetry: () => void;
  onDraftChange: (tempId: string, fields: Partial<SubtaskProposal>) => void;
  onSave: () => void;
  canSaveSubtasks: boolean;
  parent: Pick<TodoTree, "id" | "title"> | undefined;
  drafts: SubtaskDraft[];
  isPendingBreakdown: boolean;
  isSavingSubtasks: boolean;
  breakdownError: string | null;
  saveSubtasksError: string | null;
};

export const TodoBreakdownModal = ({
  opened,
  onClose,
  onExitTransitionEnd,
  onRetry,
  onDraftChange,
  onSave,
  canSaveSubtasks,
  parent,
  drafts,
  isPendingBreakdown,
  isSavingSubtasks,
  breakdownError,
  saveSubtasksError,
}: TodoBreakdownModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      onExitTransitionEnd={onExitTransitionEnd}
      title="AIタスク分解"
      withCloseButton={!isSavingSubtasks}
      closeOnEscape={false}
      closeOnClickOutside={false}
    >
      {parent && (
        <>
          <Text>対象タスク: {parent.title}</Text>

          <Stack gap="xs" mt="sm">
            {isPendingBreakdown ? (
              <Group gap="xs" role="status" justify="center">
                <Loader size="sm" type="bars" aria-hidden="true" />
                <Text size="sm" c="dimmed">
                  候補を取得中…
                </Text>
              </Group>
            ) : (
              <>
                {breakdownError && (
                  <Alert color="red" title="候補を取得できませんでした" role="alert">
                    {breakdownError}
                  </Alert>
                )}
                {!breakdownError && drafts.length === 0 && (
                  <Text size="sm" c="dimmed" role="status">
                    サブタスクの候補がありませんでした。
                  </Text>
                )}
                {drafts.map((draft) => (
                  <Paper key={draft.tempId} withBorder p="md" radius="md">
                    <Stack gap="xs">
                      <TextInput
                        label="タイトル"
                        value={draft.title}
                        disabled={isSavingSubtasks}
                        maxLength={200}
                        onChange={(event) => {
                          onDraftChange(draft.tempId, { title: event.currentTarget.value });
                        }}
                      />
                      <Textarea
                        label="説明"
                        value={draft.description}
                        disabled={isSavingSubtasks}
                        onChange={(event) => {
                          onDraftChange(draft.tempId, { description: event.currentTarget.value });
                        }}
                        autosize
                        minRows={2}
                      />
                    </Stack>
                  </Paper>
                ))}
              </>
            )}
          </Stack>

          {saveSubtasksError && (
            <Alert color="red" title="サブタスクの登録に失敗しました。" role="alert">
              {saveSubtasksError}
            </Alert>
          )}

          <Group justify="space-between" pt="xs">
            <Button variant="light" color="red" onClick={onClose} disabled={isSavingSubtasks}>
              キャンセル
            </Button>
            <Button
              variant="light"
              color="green"
              onClick={onRetry}
              disabled={isPendingBreakdown || isSavingSubtasks || !opened}
            >
              候補を再取得
            </Button>
            <Button
              variant="light"
              color="blue"
              onClick={onSave}
              disabled={isPendingBreakdown || isSavingSubtasks || !canSaveSubtasks}
              loading={isSavingSubtasks}
            >
              登録
            </Button>
          </Group>
        </>
      )}
    </Modal>
  );
};
