import React, { useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

const DraggableAccordion: React.FC = () => {
  const [items, setItems] = useState<AccordionItem[]>([
    {
      id: "1",
      title: "Accordion Item #1",
      content:
        "Content for accordion item 1. You can drag and reorder these accordions easily!",
    },
    {
      id: "2",
      title: "Accordion Item #2",
      content: "Content for accordion item 2.",
    },
    {
      id: "3",
      title: "Accordion Item #3",
      content: "Content for accordion item 3.",
    },
  ]);

  // Reorder helper function
  const reorder = (
    list: AccordionItem[],
    startIndex: number,
    endIndex: number
  ): AccordionItem[] => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  };

  // Handle drag event
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    setItems((prev) => reorder(prev, result.source.index, result.destination.index));
  };

  return (
    <div className="card-body pc-component">
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="accordionList">
          {(provided) => (
            <div
              className="accordion accordion-flush"
              id="accordionFlushExample"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {items.map((item, index) => (
                <Draggable key={item.id} draggableId={item.id} index={index}>
                  {(provided) => (
                    <div
                      className="accordion-item"
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                    >
                      <h2
                        className="accordion-header d-flex align-items-center"
                        id={`heading-${item.id}`}
                      >
                        {/* Drag handle */}
                        <span
                          {...provided.dragHandleProps}
                          className="me-2 text-muted"
                          style={{ cursor: "grab" }}
                          title="Drag to reorder"
                        >
                          <i className="ph ph-dots-six-vertical"></i>
                        </span>

                        {/* Accordion button */}
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#collapse-${item.id}`}
                          aria-expanded="false"
                          aria-controls={`collapse-${item.id}`}
                        >
                          {item.title}
                        </button>
                      </h2>

                      {/* Accordion content */}
                      <div
                        id={`collapse-${item.id}`}
                        className="accordion-collapse collapse"
                        aria-labelledby={`heading-${item.id}`}
                        data-bs-parent="#accordionFlushExample"
                      >
                        <div className="accordion-body">{item.content}</div>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default DraggableAccordion;
