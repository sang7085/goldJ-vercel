"use client";

import * as React from "react";
import { EditorContent, EditorContext, useEditor } from "@tiptap/react";
import { NodeSelection } from "prosemirror-state";

// --- Tiptap Core Extensions ---
import { StarterKit } from "@tiptap/starter-kit";
import { Image } from "@tiptap/extension-image";
import { TaskItem } from "@tiptap/extension-task-item";
import { TaskList } from "@tiptap/extension-task-list";
import { TextAlign } from "@tiptap/extension-text-align";
import { Typography } from "@tiptap/extension-typography";
import { Highlight } from "@tiptap/extension-highlight";
import TextStyle from "@tiptap/extension-text-style";
import { Extension } from "@tiptap/core";
import { Subscript } from "@tiptap/extension-subscript";
import { Superscript } from "@tiptap/extension-superscript";
import { Underline } from "@tiptap/extension-underline";
import { Placeholder } from "@tiptap/extension-placeholder";

// --- Custom Extensions ---
import { Link } from "@/components/editor/tiptap-extension/link-extension";
import { Selection } from "@/components/editor/tiptap-extension/selection-extension";
import { TrailingNode } from "@/components/editor/tiptap-extension/trailing-node-extension";

// --- UI Primitives ---
import { Button } from "@/components/editor/tiptap-ui-primitive/button";
import { Spacer } from "@/components/editor/tiptap-ui-primitive/spacer";
import {
  Toolbar,
  ToolbarGroup,
  ToolbarSeparator,
} from "@/components/editor/tiptap-ui-primitive/toolbar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
} from "@/components/editor/tiptap-ui-primitive/dropdown-menu";

// --- Tiptap Node ---
import { ImageUploadNode } from "@/components/editor/tiptap-node/image-upload-node/image-upload-node-extension";
import "@/components/editor/tiptap-node/code-block-node/code-block-node.scss";
import "@/components/editor/tiptap-node/list-node/list-node.scss";
import "@/components/editor/tiptap-node/image-node/image-node.scss";
import "@/components/editor/tiptap-node/paragraph-node/paragraph-node.scss";

// --- Tiptap UI ---
import { HeadingDropdownMenu } from "@/components/editor/tiptap-ui/heading-dropdown-menu";
import { ImageUploadButton } from "@/components/editor/tiptap-ui/image-upload-button";
import { ListDropdownMenu } from "@/components/editor/tiptap-ui/list-dropdown-menu";
import { BlockquoteButton } from "@/components/editor/tiptap-ui/blockquote-button";
import { CodeBlockButton } from "@/components/editor/tiptap-ui/code-block-button";
import {
  ColorHighlightPopover,
  ColorHighlightPopoverContent,
  ColorHighlightPopoverButton,
} from "@/components/editor/tiptap-ui/color-highlight-popover";
import {
  LinkPopover,
  LinkContent,
  LinkButton,
} from "@/components/editor/tiptap-ui/link-popover";
import { MarkButton } from "@/components/editor/tiptap-ui/mark-button";
import { TextAlignButton } from "@/components/editor/tiptap-ui/text-align-button";
import { UndoRedoButton } from "@/components/editor/tiptap-ui/undo-redo-button";
import { TextColorPopover } from "@/components/editor/tiptap-ui/text-color-popover/text-color-popover";

// --- Icons ---
import { ArrowLeftIcon } from "@/components/editor/tiptap-icons/arrow-left-icon";
import { HighlighterIcon } from "@/components/editor/tiptap-icons/highlighter-icon";
import { LinkIcon } from "@/components/editor/tiptap-icons/link-icon";
import { LineHeightIcon } from "@/components/editor/tiptap-icons/line-height-icon";
import { ChevronDownIcon } from "@/components/editor/tiptap-icons/chevron-down-icon";

// --- Hooks ---
import { useMobile } from "@/hooks/use-mobile";
import { useWindowSize } from "@/hooks/use-window-size";
import { useCursorVisibility } from "@/hooks/use-cursor-visibility";

// --- Components ---
// import { ThemeToggle } from "@/components/editor/simple/theme-toggle";

// --- Lib ---
import { handleImageUpload, MAX_FILE_SIZE } from "@/lib/tiptap-utils";

// --- Styles ---
import "@/components/editor/simple/simple-editor.scss";

// 드래그 / 선택 및 정렬 속성을 명시적으로 허용하는 커스텀 이미지 익스텐션
const CustomImage = Image.extend({
  draggable: true,
  selectable: true,
}).extend({
  addAttributes() {
    return {
      // 기본 Image 익스텐션의 기존 속성 유지
      ...this.parent?.(),
      // 정렬용 커스텀 속성 (data-align="left|center|right")
      dataAlign: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-align") || null,
        renderHTML: (attributes) => {
          if (!attributes.dataAlign) return {};
          return { "data-align": attributes.dataAlign };
        },
      },
    };
  },
  addCommands() {
    return {
      /**
       * 이미지 정렬 전용 커맨드
       * usage: editor.chain().focus().setImageAlign("center").run()
       */
      setImageAlign:
        (align) =>
        ({ commands }) =>
          commands.updateAttributes(this.name, {
            dataAlign: align,
          }),
    };
  },
});

// 이미지 업로드 래퍼 함수 - ImageUploadNode가 기대하는 파라미터 순서에 맞춤
const imageUploadWrapper = (file, onProgress, abortSignal) => {
  return handleImageUpload(file, undefined, onProgress, abortSignal);
};

// TextStyle용 로컬 Color 익스텐션 (외부 패키지 없이 텍스트 색상 지원)
const Color = Extension.create({
  name: "color",
  addOptions() {
    return {
      types: ["textStyle"],
    };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          color: {
            default: null,
            parseHTML: (element) =>
              element.style.color?.replace(/['"]+/g, "") || null,
            renderHTML: (attributes) => {
              if (!attributes.color) {
                return {};
              }
              return {
                style: `color: ${attributes.color}`,
              };
            },
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setColor:
        (color) =>
        ({ chain }) =>
          chain().setMark("textStyle", { color }).run(),
      unsetColor:
        () =>
        ({ chain }) =>
          chain().setMark("textStyle", { color: null }).run(),
    };
  },
});

// 문단 줄간격(line-height) 조절용 로컬 익스텐션
const LineHeight = Extension.create({
  name: "lineHeight",
  addGlobalAttributes() {
    return [
      {
        types: ["paragraph"],
        attributes: {
          lineHeight: {
            default: null,
            parseHTML: (element) => element.style.lineHeight || null,
            renderHTML: (attributes) => {
              if (!attributes.lineHeight) return {};
              return {
                style: `line-height: ${attributes.lineHeight}`,
              };
            },
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setLineHeight:
        (value) =>
        ({ commands }) =>
          commands.updateAttributes("paragraph", { lineHeight: value }),
      unsetLineHeight:
        () =>
        ({ commands }) =>
          commands.updateAttributes("paragraph", { lineHeight: null }),
    };
  },
});

const LINE_HEIGHT_OPTIONS = ["0.5", "1.0", "1.5", "2.0", "2.5"];

const LineHeightDropdown = ({ editor }) => {
  const [open, setOpen] = React.useState(false);

  if (!editor) return null;

  const current =
    editor.getAttributes("paragraph")?.lineHeight?.toString() || "";

  const applyLineHeight = (value) => {
    if (!editor) return;

    if (!value) {
      editor.chain().focus().unsetLineHeight().run();
    } else {
      editor.chain().focus().setLineHeight(value).run();
    }
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          data-style="ghost"
          data-active-state={current ? "on" : "off"}
          aria-label="줄간격 조절"
          tooltip="줄간격"
        >
          <LineHeightIcon className="tiptap-button-icon" />
          <ChevronDownIcon className="tiptap-button-dropdown-small" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="line-height-dropdown-menu">
        <DropdownMenuGroup>
          {LINE_HEIGHT_OPTIONS.map((value) => (
            <DropdownMenuItem
              key={value}
              onClick={() => applyLineHeight(value)}
              className="line-height-dropdown-item"
            >
              <span>{value}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const MainToolbarContent = ({ onHighlighterClick, onLinkClick, isMobile, editor }) => {
  return (
    <>
      <Spacer />
      <ToolbarGroup>
        <UndoRedoButton action="undo" />
        <UndoRedoButton action="redo" />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        {/* 텍스트 컬러 팔레트 (클릭 시 팝오버로 색상 선택) */}
        {!isMobile && <TextColorPopover editor={editor} />}
        <HeadingDropdownMenu levels={[1, 2, 3, 4]} />
        <ListDropdownMenu types={["bulletList", "orderedList", "taskList"]} />
        <BlockquoteButton />
        <CodeBlockButton />
        <LineHeightDropdown editor={editor} />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <MarkButton type="bold" />
        <MarkButton type="italic" />
        <MarkButton type="strike" />
        <MarkButton type="underline" />
        {/* 하이라이트: 팝오버 대신 단일 토글 버튼로 단순화 */}
        <Button
          type="button"
          data-style="ghost"
          data-active-state={editor?.isActive("highlight") ? "on" : "off"}
          aria-label="하이라이트"
          onClick={() => {
            if (!editor) return;
            editor.chain().focus().toggleHighlight().run();
          }}
        >
          <HighlighterIcon className="tiptap-button-icon" />
        </Button>
        {!isMobile ? <LinkPopover /> : <LinkButton onClick={onLinkClick} />}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <MarkButton type="superscript" />
        <MarkButton type="subscript" />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <TextAlignButton align="left" />
        <TextAlignButton align="center" />
        <TextAlignButton align="right" />
        <TextAlignButton align="justify" />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ImageUploadButton text="이미지" />
      </ToolbarGroup>
      <Spacer />
    </>
  );
};

const MobileToolbarContent = ({ type, onBack }) => (
  <>
    <ToolbarGroup>
      <Button data-style="ghost" onClick={onBack}>
        <ArrowLeftIcon className="tiptap-button-icon" />
        {type === "highlighter" ? (
          <HighlighterIcon className="tiptap-button-icon" />
        ) : (
          <LinkIcon className="tiptap-button-icon" />
        )}
      </Button>
    </ToolbarGroup>

    <ToolbarSeparator />

    {type === "highlighter" ? (
      <ColorHighlightPopoverContent />
    ) : (
      <LinkContent />
    )}
  </>
);

export function SimpleEditor({ initialContent, content, onChange, placeholder = "내용을 입력하세요." }) {
  const isMobile = useMobile();
  const windowSize = useWindowSize();
  const [mobileView, setMobileView] = React.useState("main");
  const toolbarRef = React.useRef(null);

  const editor = useEditor({
    content: content || initialContent || "",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        autocomplete: "off",
        autocorrect: "off",
        autocapitalize: "off",
        "aria-label": "Main content area, start typing to enter text.",
      },
      // 이미지 클릭 시 확실하게 NodeSelection으로 선택되도록 강제
      handleDOMEvents: {
        mousedown: (view, event) => {
          const target = event.target;
          if (target instanceof HTMLElement && target.tagName === "IMG") {
            try {
              const pos = view.posAtDOM(target, 0);
              const tr = view.state.tr.setSelection(
                NodeSelection.create(view.state.doc, pos)
              );
              view.dispatch(tr);
              return true;
            } catch {
              // posAtDOM 실패 시 기본 동작 유지
              return false;
            }
          }
          return false;
        },
      },
    },
    extensions: [
      StarterKit,
      TextStyle,
      Color,
      LineHeight,
      // 문단 정렬(TextAlign) + 이미지 정렬(CustomImage.setImageAlign)
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Underline,
      TaskList,
      TaskItem.configure({ nested: true }),
      Highlight.configure({ multicolor: true }),
      CustomImage,
      Typography,
      Superscript,
      Subscript,

      Selection,
      ImageUploadNode.configure({
        accept: "image/*",
        maxSize: MAX_FILE_SIZE,
        limit: 3,
        upload: imageUploadWrapper,
        onError: (error) => console.error("Upload failed:", error),
      }),
      TrailingNode,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({
        placeholder: placeholder,
      }),
    ],
    onUpdate: ({ editor }) => {
      if (onChange) {
        onChange(editor.getHTML());
      }
    },
  });

  // 이미지 경로 변환을 위한 effect (상대 경로를 절대 경로로 변환)
  React.useEffect(() => {
    if (editor && editor.view) {
      const convertImageUrls = () => {
        const images = editor.view.dom.querySelectorAll("img");
        images.forEach((img) => {
          if (!img.src) return;
          
          // /uploads/... 경로를 백엔드 API URL과 결합하여 절대 경로로 변환 (상대 경로인 경우만)
          if (img.src.startsWith("/uploads/") && !img.src.startsWith("http")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
            const baseUrl = apiUrl.replace(/\/api$/, "");
            img.src = `${baseUrl}${img.src}`;
          }
        });
      };

      // 초기 로드 시 변환
      convertImageUrls();

      // 에디터 업데이트 시마다 변환
      const observer = new MutationObserver(convertImageUrls);
      observer.observe(editor.view.dom, {
        childList: true,
        subtree: true,
      });

      return () => observer.disconnect();
    }
  }, [editor]);

  // content가 변경될 때 에디터 내용 업데이트
  React.useEffect(() => {
    if (editor && content !== undefined && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [editor, content]);

  // initialContent가 변경될 때 에디터 내용 업데이트 (content가 없을 때만)
  React.useEffect(() => {
    if (editor && initialContent !== undefined && !content) {
      editor.commands.setContent(initialContent);
    }
  }, [editor, initialContent, content]);

  const bodyRect = useCursorVisibility({
    editor,
    overlayHeight: toolbarRef.current?.getBoundingClientRect().height ?? 0,
  });

  React.useEffect(() => {
    if (!isMobile && mobileView !== "main") {
      setMobileView("main");
    }
  }, [isMobile, mobileView]);

  return (
    <EditorContext.Provider value={{ editor }}>
      <Toolbar
        ref={toolbarRef}
        style={
          isMobile
            ? {
                bottom: `calc(100% - ${windowSize.height - bodyRect.y}px)`,
              }
            : {}
        }
      >
        {mobileView === "main" ? (
          <MainToolbarContent
            onHighlighterClick={() => setMobileView("highlighter")}
            onLinkClick={() => setMobileView("link")}
            isMobile={isMobile}
            editor={editor}
          />
        ) : (
          <MobileToolbarContent
            type={mobileView === "highlighter" ? "highlighter" : "link"}
            onBack={() => setMobileView("main")}
          />
        )}
      </Toolbar>
      <div className="content-wrapper">
        <EditorContent
          editor={editor}
          role="presentation"
          className="simple-editor-content"
        />
      </div>
    </EditorContext.Provider>
  );
}
