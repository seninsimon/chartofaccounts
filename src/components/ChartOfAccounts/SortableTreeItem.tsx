import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Table, Text, Box, ActionIcon, rem } from "@mantine/core";
import {
  IconChevronRight,
  IconChevronDown,
  IconGripVertical,
} from "@tabler/icons-react";
import type { FlattenedAccount } from "../../utils/treeUtils";

interface SortableTreeItemProps {
  item: FlattenedAccount;
  getRowColor: (type: string, level: number) => string;
  onToggle: (id: string) => void;
  isOver?: boolean;
  dropPosition?: "before" | "after" | "inside" | null;
}

export function SortableTreeItem({
  item,
  getRowColor,
  onToggle,
  isOver,
  dropPosition,
}: SortableTreeItemProps) {
  const { account, depth } = item;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: account.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const hasChildren = account.children && account.children.length > 0;
  const rowBgColor = getRowColor(account.type, depth);
  const isRoot = depth === 0;
  const textColor = isRoot ? "black" : "#005398";
  const fontWeight = isRoot || hasChildren ? 600 : 400;

  // Calculate drop indicator styles
  const getDropIndicatorStyle = () => {
    if (!isOver || !dropPosition) return {};

    const baseStyle = {
      position: "relative" as const,
    };

    if (dropPosition === "before") {
      return {
        ...baseStyle,
        boxShadow: "inset 0 2px 0 0 #228be6",
      };
    } else if (dropPosition === "after") {
      return {
        ...baseStyle,
        boxShadow: "inset 0 -2px 0 0 #228be6",
      };
    } else if (dropPosition === "inside") {
      return {
        ...baseStyle,
        boxShadow: "inset 0 0 0 2px #228be6",
        backgroundColor: "rgba(34, 139, 230, 0.1)",
      };
    }
    return {};
  };

  return (
    <Table.Tr
      ref={setNodeRef}
      style={{
        ...style,
        ...getDropIndicatorStyle(),
        borderBottom: "1px solid #dee2e6",
      }}
      bg={rowBgColor}
      {...attributes}
    >
      <Table.Td style={{ paddingLeft: rem(depth * 20 + 10) }}>
        <Box style={{ display: "flex", alignItems: "center" }}>
          {/* Drag Handle */}
          {account.isDraggable !== false ? (
            <ActionIcon
              variant="transparent"
              size="sm"
              color="gray"
              style={{ cursor: "grab", touchAction: "none" }}
              mr={5}
              {...listeners}
            >
              <IconGripVertical size={14} />
            </ActionIcon>
          ) : (
            <Box w={26} />
          )}

          {/* Expand/Collapse Button */}
          {hasChildren && (
            <ActionIcon
              variant="transparent"
              size="sm"
              onClick={() => onToggle(account.id)}
              color="dark"
              mr={5}
            >
              {item.collapsed ? (
                <IconChevronRight size={14} />
              ) : (
                <IconChevronDown size={14} />
              )}
            </ActionIcon>
          )}
          {!hasChildren && <Box w={24} />}

          {/* Account Name */}
          <Text
            fw={fontWeight}
            c={textColor}
            size="sm"
            style={{ textTransform: isRoot ? "uppercase" : "none" }}
          >
            {account.name}
          </Text>
        </Box>
      </Table.Td>
      <Table.Td>
        <Text size="sm" c="dimmed" ta="center">
          {account.code}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" c="dimmed" ta="center">
          {account.acType}
        </Text>
      </Table.Td>
    </Table.Tr>
  );
}
