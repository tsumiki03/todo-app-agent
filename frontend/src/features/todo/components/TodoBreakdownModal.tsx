import { Modal, Text, Button, Group } from "@mantine/core";
import type { TodoTree } from "../types";

type TodoBreakdownModalProps =
{
  opened: boolean;
  onClose: () => void;
  parent: Pick<TodoTree, "id" | "title">;
};

export const TodoBreakdownModal = ({ opened, onClose, parent }: TodoBreakdownModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="AIタスク分解"
    >
      <Text>{parent.title}</Text>
      <Group justify="space-between" pt="xs">
        <Button
          variant="light"
          color="red"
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
    </Modal>
  );
};
