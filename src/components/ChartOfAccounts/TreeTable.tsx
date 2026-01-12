import { useState, useMemo, useCallback } from "react";
import { Table, Card, ScrollArea } from "@mantine/core";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
  MeasuringStrategy,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Account } from "../../types";
import { SortableTreeItem } from "./SortableTreeItem";
import { flattenTree, moveAccount } from "../../utils/treeUtils";

interface TreeTableProps {
  data: Account[];
  onDataChange: (newData: Account[]) => void;
}

export function TreeTable({ data, onDataChange }: TreeTableProps) {
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [dropPosition, setDropPosition] = useState<
    "before" | "after" | "inside" | null
  >(null);

  // Calculate the flattened tree based on current data and collapsed state
  const flattenedItems = useMemo(() => {
    return flattenTree(data, null, 0, collapsedIds);
  }, [data, collapsedIds]);

  // Get IDs for SortableContext
  const itemIds = useMemo(
    () => flattenedItems.map((item) => item.id),
    [flattenedItems]
  );

  // Find the active item for drag overlay
  const activeItem = useMemo(() => {
    if (!activeId) return null;
    return flattenedItems.find((item) => item.id === activeId) || null;
  }, [activeId, flattenedItems]);

  // Toggle collapse state
  const handleToggle = useCallback((id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  // Configure sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const getRowColor = (type: string, level: number) => {
    if (level === 0) {
      switch (type) {
        case "Asset":
          return "#E0F7FA";
        case "Liability":
          return "#FFEBEE";
        case "Capital":
          return "#E3F2FD";
        case "Income":
          return "#FFFDE7";
        case "Expense":
          return "#F3E5F5";
        default:
          return "white";
      }
    }
    return "white";
  };

  // Handle drag start
  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  // Handle drag over - determine drop position based on cursor position
  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) {
      setOverId(null);
      setDropPosition(null);
      return;
    }

    setOverId(over.id as string);

    // Get the over item to check if it can have children
    const overItem = flattenedItems.find((item) => item.id === over.id);
    if (!overItem) {
      setDropPosition("after");
      return;
    }

    const activeItem = flattenedItems.find((item) => item.id === active.id);
    if (!activeItem) return;

    // 1. Prevent dragging items of different types (e.g. Asset to Liability)
    if (activeItem.account.type !== overItem.account.type) {
      setDropPosition(null);
      setOverId(null);
      return;
    }

    // 2. Handling drops onto ROOT items (isDraggable === false)
    if (overItem.account.isDraggable === false) {
      // Can ONLY drop inside a root item, never before or after (which would make it a sibling of root)
      setDropPosition("inside");
      return;
    }

    // Calculate position based on cursor Y relative to the item
    const overRect = over.rect;
    if (overRect && event.activatorEvent && "clientY" in event.activatorEvent) {
      const clientY = (event.activatorEvent as MouseEvent).clientY;
      const relativeY = clientY - overRect.top;
      const height = overRect.height;

      const canDropInside = true;

      if (relativeY < height * 0.25) {
        setDropPosition("before");
      } else if (relativeY > height * 0.75) {
        setDropPosition("after");
      } else if (canDropInside) {
        setDropPosition("inside");
      } else {
        setDropPosition("after");
      }
    } else {
      setDropPosition("after");
    }
  };

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id && dropPosition) {
      const newData = moveAccount(
        data,
        active.id as string,
        over.id as string,
        dropPosition
      );
      onDataChange(newData);
    }

    setActiveId(null);
    setOverId(null);
    setDropPosition(null);
  };

  // Handle drag cancel
  const handleDragCancel = () => {
    setActiveId(null);
    setOverId(null);
    setDropPosition(null);
  };

  return (
    <Card shadow="sm" padding={5} radius="md" withBorder>
      <ScrollArea>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
          measuring={{
            droppable: {
              strategy: MeasuringStrategy.Always,
            },
          }}
        >
          <SortableContext
            items={itemIds}
            strategy={verticalListSortingStrategy}
          >
            <Table verticalSpacing="xs" withRowBorders highlightOnHover>
              <Table.Thead bg="gray.2">
                <Table.Tr>
                  <Table.Th w="60%">Accounts</Table.Th>
                  <Table.Th w="20%" style={{ textAlign: "center" }}>
                    A/C Code
                  </Table.Th>
                  <Table.Th w="20%" style={{ textAlign: "center" }}>
                    A/C Type
                  </Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {flattenedItems.map((item) => (
                  <SortableTreeItem
                    key={item.id}
                    item={item}
                    getRowColor={getRowColor}
                    onToggle={handleToggle}
                    isOver={overId === item.id}
                    dropPosition={overId === item.id ? dropPosition : null}
                  />
                ))}
              </Table.Tbody>
            </Table>
          </SortableContext>

          {/* Drag Overlay */}
          <DragOverlay>
            {activeItem ? (
              <Table
                style={{
                  width: "100%",
                  backgroundColor: "white",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  borderRadius: "4px",
                }}
              >
                <Table.Tbody>
                  <SortableTreeItem
                    item={activeItem}
                    getRowColor={getRowColor}
                    onToggle={() => {}}
                  />
                </Table.Tbody>
              </Table>
            ) : null}
          </DragOverlay>
        </DndContext>
      </ScrollArea>
    </Card>
  );
}
