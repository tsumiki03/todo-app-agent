import { Modal, Text, Button, Group } from "@mantine/core";
import type { TodoTree } from "../types";

type TodoBreakdownModalProps =
{
  opened: boolean;
  onClose: () => void;
  onExitTransitionEnd: () => void;
  parent: Pick<TodoTree, "id" | "title"> | undefined;
};

export const TodoBreakdownModal = ({ opened, onClose, onExitTransitionEnd, parent }: TodoBreakdownModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      onExitTransitionEnd={onExitTransitionEnd}
      title="AIタスク分解"
    >
      {parent && (
        <>
          <Text>{parent.title}</Text>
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
