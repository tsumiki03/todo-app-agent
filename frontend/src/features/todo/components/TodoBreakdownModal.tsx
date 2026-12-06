import {
    Alert,
  Button, 
  Group,
  Loader,
  Modal, 
  Paper,
  Stack,
  Text, 
} from "@mantine/core";
import type { TodoTree, SubtaskDraft } from "../types";

type TodoBreakdownModalProps =
{
  opened: boolean;
  onClose: () => void;
  onExitTransitionEnd: () => void;
  onRetry: () => void;
  parent: Pick<TodoTree, "id" | "title"> | undefined;
  drafts: SubtaskDraft[]; 
  isPendingBreakdown: boolean;
  breakdownError: string | null;
};

export const TodoBreakdownModal = ({
  opened,
  onClose,
  onExitTransitionEnd,
  onRetry,
  parent,
  drafts,
  isPendingBreakdown,
  breakdownError
}: TodoBreakdownModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      onExitTransitionEnd={onExitTransitionEnd}
      title="AIタスク分解"
    >
      {parent && (
        <>
          <Text>対象タスク: {parent.title}</Text>

          <Stack gap="xs" mt="sm">
            {isPendingBreakdown ? (
              <Group gap="xs" role="status" justify="center">
                <Loader size="sm" type="bars" aria-hidden="true" />
                <Text role="status" size="sm" c="dimmeed">
                  候補を取得中...
                </Text>
              </Group>
            ) : breakdownError ? (
              <Alert color="red" title="候補を取得できませんでした" role="alert">
                {breakdownError}
              </Alert>
            ) : (
              drafts.map((draft) => (
                <Paper key={draft.tempId} withBorder p="md" radius="md">
                  <Text>{draft.title}</Text>
                  <Text>{draft.description}</Text>
                </Paper>
              ))
            )}
          </Stack>

          <Group justify="space-between" pt="xs">
            <Button
              variant="light"
              color="red"
              onClick={onClose}
            >
              キャンセル
            </Button>
            <Button
              variant="light"
              color="green"
              onClick={onRetry}
              disabled={isPendingBreakdown}
            >
              候補を再取得
            </Button>
            <Button
              variant="light"
              color="blue"
              disabled={isPendingBreakdown}
            >
              登録
            </Button>
          </Group>
        </>
      )}
    </Modal>
  );
};
