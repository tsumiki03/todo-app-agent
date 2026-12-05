import {
  Button, 
  Group,
  LoadingOverlay,
  Modal, 
  Paper,
  Text, 
} from "@mantine/core";
import type { TodoTree, SubtaskDraft } from "../types";

type TodoBreakdownModalProps =
{
  opened: boolean;
  onClose: () => void;
  onExitTransitionEnd: () => void;
  parent: Pick<TodoTree, "id" | "title"> | undefined;
  drafts: SubtaskDraft[]; 
  isPendingBreakdown: boolean;
  breakdownError: string | null;
};

export const TodoBreakdownModal = ({
  opened,
  onClose,
  onExitTransitionEnd,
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
          <LoadingOverlay visible={isPendingBreakdown} loaderProps={{ children: '候補を取得中...' }} />
          <Text>対象タスク: {parent.title}</Text>
          {
            drafts.map((draft) => (
              <Paper key={draft.tempId} withBorder p="md" radius="md">
                <Text>{draft.title}</Text>
                <Text>{draft.description}</Text>
              </Paper>
            ))
          }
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
              color="blue"
            >
              登録
            </Button>
          </Group>
        </>
      )}
    </Modal>
  );
};
