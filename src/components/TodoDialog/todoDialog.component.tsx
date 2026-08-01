"use client";
import React from "react";

const TodoDialog = () => {
  return (
    <>
      <button
        // @ts-expect-error valid
        command="show-modal"
        commandfor="info-dialog"
        className="cursor-pointer"
      >
        Info
      </button>

      <dialog
        id="info-dialog"
        className="top-1/2 left-1/2 -translate-1/2 p-5 bg-background text-white backdrop:bg-background backdrop:opacity-50 border-2 border-white min-w-2xs max-w-[50%]"
      >
        <article>
          <h5 className="text-2xl font-semibold mb-4">Grid Designer</h5>

          <h5 className="text-xl font-semibold mb-1">Feature&apos;s</h5>
          <ul className="list-disc ml-4 mb-5">
            <li>
              Use grid properties form to set the required config for 2D grid.
            </li>
            <li>Use grid items form to place the item in the 2D grid.</li>
            <li>You can color code the items to see it on grid.</li>
            <li>Validating for invalid & out of bounds cases.</li>
            <li>
              Detecting conflicting regions on 2D grid and highlight them.
            </li>
            <li>Reizing grid item with in 2D grid.</li>
            <li>Drag & Drop grid item with in 2D grid.</li>
            <li>Copy state to clipboard.</li>
            <li>Different screen width within grid renderer.</li>
            <li>
              Cell width & height as %&apos;s of screen width/some reference.
            </li>
            <li>
              Showing previews of the pages to avoid confusion - select/build
              any layout & it will open the preview in a new tab for reference
              only, not for interaction.
            </li>
          </ul>

          <h5 className="text-xl font-semibold mb-1">Todo&apos;s</h5>
          <ol className="list-decimal ml-4 mb-5">
            <li>
              Autoscroll when dragging items near the edge of the grid or when
              going out of bounds.
            </li>
            <li>
              Minimize grid properties input elements with fieldset and legend
            </li>
          </ol>
        </article>

        <aside className="flex">
          <button
            // @ts-expect-error valid
            commandfor="info-dialog"
            command="close"
            className="bg-white text-background px-2 py-1 ml-auto"
          >
            Close
          </button>
        </aside>
      </dialog>
    </>
  );
};

export default TodoDialog;
