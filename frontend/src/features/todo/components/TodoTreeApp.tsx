import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Center,
  Container,
  Divider,
  Loader,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { WarningCircleIcon, RobotIcon } from "@phosphor-icons/react";
import { useTodoTree } from "../hooks/useTodoTree";
import { useTodoMutations } from "../hooks/useTodoMutations";
import { TodoInput } from "./TodoInput";
import { TodoTreeRow } from "./TodoTreeRow";
import { TodoBreakdownModal } from "./TodoBreakdownModal";
import { useTodoBreakdown } from "../hooks/useTodoBreakdown";
import { useSubtaskEditor } from "../hooks/useSubtaskEditor";

export const TodoTreeApp = () => {
  const { todoTrees, isLoading, error } = useTodoTree();
  const { addTodo, addError } = useTodoMutations();

  const [selectedParentId, setSelectedParentId] = useState<number | null>(null); 
  const [opened, { open, close }] = useDisclosure(false);

  const {
    breakdownTodo,
    isPending: isPendingBreakdown,
    error: breakdownError,
  } = useTodoBreakdown();
  
  const {
    drafts,
    initializeDrafts,
    reset: resetSubtaskEdit
  } = useSubtaskEditor();

  const selectedParent = todoTrees.find((parent) => parent.id === selectedParentId);

  const handleAddTodo = async (title: string, description?: string): Promise<void> => {
    await addTodo(title, description);
  };

  const handleBreakdown = async (parentId: number) => {
    setSelectedParentId(parentId);
    open();

    try {
      const response = await breakdownTodo(parentId);
      initializeDrafts(response.subtasks);
    } catch {
      // useTodoBreakdown が保持するエラーをモーダルに表示する
    }
  } 

  // ローディング画面
  if (isLoading) {
    return (
      <Center style={{ minHeight: "50vh" }}>
        <Loader size="lg" color="blue" type="oval" />
      </Center>
    );
  }

  return (
    <Container size="xs" py="xl">
      <Paper shadow="md" p="xl" radius="md" withBorder>
        <Title order={1} size="h2" ta="center" mb="lg">
          Todo tree app
        </Title>

        {/* 一覧取得エラー表示 */}
        {error && (
          <Alert
            variant="light"
            color="red"
            title="一覧取得でエラーが発生しました"
            icon={<WarningCircleIcon size={20} />}
            radius="md"
            mb="md"
          >
            {error}
          </Alert>
        )}

        {/* タスク追加エラー表示 */}
        {addError && (
          <Alert
            variant="light"
            color="red"
            title="タスク追加でエラーが発生しました"
            icon={<WarningCircleIcon size={20} />}
            radius="md"
            mb="md"
          >
            {addError}
          </Alert>
        )}

        {/* タスク入力フォーム */}
        <TodoInput onAdd={handleAddTodo} />

        <Divider my="md" label="タスク一覧" labelPosition="center" />

        {/* タスク一覧表示 */}
        <Stack gap="xs">
          {todoTrees.length === 0
            ? !error && (
                <Text c="dimmed" ta="center" py="xl" size="sm">
                  タスクがまだ登録されていません
                </Text>
              )
            : todoTrees.map((parent) => (
                <Paper key={parent.id} withBorder p="md" radius="md">
                  <TodoTreeRow todo={parent}></TodoTreeRow>
                  {parent.subtasks.length > 0 && (
                    <Stack
                      component="ul"
                      role="list"
                      gap="xs"
                      mt="xs"
                      mb={0}
                      pl="md"
                      style={{ listStyle: "none" }}
                    >
                      {parent.subtasks.map((child) => (
                        <li key={child.id}>
                          <TodoTreeRow todo={child}></TodoTreeRow>
                        </li>
                      ))}
                    </Stack>
                  )}
                  <Box style={{ display: "flex", justifyContent: "center" }} pt="xs">
                    <Button
                      justify="center"
                      variant="light"
                      leftSection={<RobotIcon size={20} />}
                      onClick={() => handleBreakdown(parent.id)}
                    >
                      AIタスク分解
                    </Button>
                  </Box>
                </Paper>
              ))}
        </Stack>
        <TodoBreakdownModal
          opened={opened} 
          onClose={close} 
          onExitTransitionEnd={() => {
            setSelectedParentId(null);
            resetSubtaskEdit();
          }}
          parent={selectedParent}
          drafts={drafts}
          isPendingBreakdown={isPendingBreakdown}
          breakdownError={breakdownError} 
        />
      </Paper>
    </Container>
  );
};
