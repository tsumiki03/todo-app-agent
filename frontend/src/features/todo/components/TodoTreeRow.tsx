import {
  Accordion,
  ActionIcon,
  Alert,
  Box,
  Button,
  Checkbox,
  Group,
  Paper,
  Stack,
  Textarea,
  TextInput,
} from "@mantine/core";
import { TrashIcon, CheckIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { Todo } from "../types";
import { useTodoMutations } from "../hooks/useTodoMutations";

type TodoTreeRowProps = {
  todo: Pick<Todo, "id" | "title" | "description" | "is_done">
};

export const TodoTreeRow = ({ todo }: TodoTreeRowProps) => {
  const {
    updateTodo, 
    deleteTodo,
    isUpdating,
    isDeleting,
    updateError, 
    deleteError 
  } = useTodoMutations();
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description || "");


  const handleToggleTodo = async () => {
    try {
      await updateTodo(todo.id, {is_done: !todo.is_done });
    } catch {
      // フックが保持する updateError を Alert に表示する
    }
  };

  const handleUpdateTodo = async () => {
    try {
      await updateTodo(todo.id, {
        title: editTitle.trim(),
        description: editDesc.trim(),
      });
    } catch {
      // フックが保持する updateError を Alert に表示する
    }
  };

  const handleDeleteTodo = async () => {
    try {
      await deleteTodo(todo.id);
    } catch {
      // フックが保持する deleteError を Alert に表示する
    }
  };

  return (
    <Paper shadow="xs" radius="md" withBorder mb="sm">
      <Group align="flex-start" gap="sm" p="sm">
        {/* 完了チェックボックス */}
        <Checkbox
          checked={todo.is_done}
          onChange={handleToggleTodo}
          size="md"
          mt={6}
          aria-label="Toggle todo completion"
          disabled={isUpdating || isDeleting}
        />

        {/* 折りたたみ詳細アコーディオン */}
        <Box style={{ flex: 1 }}>
          <Accordion variant="separated" radius="md" chevronPosition="right">
            <Accordion.Item value={String(todo.id)} style={{ border: "none" }}>
              <Accordion.Control p="xs">
                {/* 展開前にヘッダー部分でタイトルを即時編集・表示する入力欄 */}
                <TextInput
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onClick={(e) => e.stopPropagation()} // アコーディオンの開閉イベント発生を防止
                  variant="unstyled"
                  placeholder="タスクのタイトル"
                  fw={500}
                  style={{
                    textDecoration: todo.is_done ? "line-through" : "none",
                    opacity: todo.is_done ? 0.5 : 1,
                  }}
                />
              </Accordion.Control>

              <Accordion.Panel>
                <Stack gap="sm" pt="xs">
                  <Textarea
                    label="説明"
                    placeholder="詳細なメモなど..."
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    minRows={2}
                    autosize
                    size="sm"
                  />

                  <Group justify="space-between" pt="xs">
                    {/* 削除ボタン (赤色の ActionIcon または Button) */}
                    <ActionIcon
                      variant="light"
                      color="red"
                      size="lg"
                      onClick={handleDeleteTodo}
                      loading={isDeleting}
                      title="削除"
                      disabled={isUpdating || isDeleting}
                    >
                      <TrashIcon size={18} />
                    </ActionIcon>


                    {/* 削除エラー表示 */}
                    {deleteError && (
                      <Alert
                        variant="light"
                        color="red"
                        title="削除でエラーが発生しました"
                        icon={<WarningCircleIcon size={20} />}
                        radius="md"
                        mb="md"
                      >
                        {deleteError}
                      </Alert>
                    )}

                    {/* 保存ボタン */}
                    <Button
                      variant="light"
                      color="blue"
                      size="xs"
                      leftSection={<CheckIcon size={16} />}
                      onClick={handleUpdateTodo}
                      loading={isUpdating}
                      disabled={!editTitle.trim() || isUpdating || isDeleting}
                    >
                      保存
                    </Button>
                  </Group>
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion>
          {/* 更新エラー表示 */}
          {updateError && (
            <Alert
              variant="light"
              color="red"
              title="更新でエラーが発生しました"
              icon={<WarningCircleIcon size={20} />}
              radius="md"
              mb="md"
            >
              {updateError}
            </Alert>
          )}
        </Box>
      </Group>
    </Paper>
  ); 
};
