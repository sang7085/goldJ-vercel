import { uploadAPI } from "./api";

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

/**
 * Checks if a mark exists in the editor schema
 * @param markName - The name of the mark to check
 * @param editor - The editor instance
 * @returns boolean indicating if the mark exists in the schema
 */
export const isMarkInSchema = (markName, editor) => {
  if (!editor?.schema) return false;
  return editor.schema.spec.marks.get(markName) !== undefined;
};

/**
 * Checks if a node exists in the editor schema
 * @param nodeName - The name of the node to check
 * @param editor - The editor instance
 * @returns boolean indicating if the node exists in the schema
 */
export const isNodeInSchema = (nodeName, editor) => {
  if (!editor?.schema) return false;
  return editor.schema.spec.nodes.get(nodeName) !== undefined;
};

/**
 * Gets the active attributes of a specific mark in the current editor selection.
 *
 * @param editor - The Tiptap editor instance.
 * @param markName - The name of the mark to look for (e.g., "highlight", "link").
 * @returns The attributes of the active mark, or `null` if the mark is not active.
 */
export function getActiveMarkAttrs(editor, markName) {
  if (!editor) return null;
  const { state } = editor;
  const marks = state.storedMarks || state.selection.$from.marks();
  const mark = marks.find((mark) => mark.type.name === markName);

  return mark?.attrs ?? null;
}

/**
 * Checks if a node is empty
 */
export function isEmptyNode(node) {
  return !!node && node.content.size === 0;
}

/**
 * Utility function to conditionally join class names into a single string.
 * Filters out falsey values like false, undefined, null, and empty strings.
 *
 * @param classes - List of class name strings or falsey values.
 * @returns A single space-separated string of valid class names.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Finds the position and instance of a node in the document
 * @param props Object containing editor, node (optional), and nodePos (optional)
 * @param props.editor The TipTap editor instance
 * @param props.node The node to find (optional if nodePos is provided)
 * @param props.nodePos The position of the node to find (optional if node is provided)
 * @returns An object with the position and node, or null if not found
 */
export function findNodePosition(props) {
  const { editor, node, nodePos } = props;

  if (!editor || !editor.state?.doc) return null;

  // Zero is valid position
  const hasValidNode = node !== undefined && node !== null;
  const hasValidPos = nodePos !== undefined && nodePos !== null;

  if (!hasValidNode && !hasValidPos) {
    return null;
  }

  if (hasValidPos) {
    try {
      const nodeAtPos = editor.state.doc.nodeAt(nodePos);
      if (nodeAtPos) {
        return { pos: nodePos, node: nodeAtPos };
      }
    } catch (error) {
      console.error("Error checking node at position:", error);
      return null;
    }
  }

  // Otherwise search for the node in the document
  let foundPos = -1;
  let foundNode = null;

  editor.state.doc.descendants((currentNode, pos) => {
    // TODO: Needed?
    // if (currentNode.type && currentNode.type.name === node!.type.name) {
    if (currentNode === node) {
      foundPos = pos;
      foundNode = currentNode;
      return false;
    }
    return true;
  });

  return foundPos !== -1 && foundNode !== null
    ? { pos: foundPos, node: foundNode }
    : null;
}

/**
 * Handles image upload with progress tracking and abort capability
 * @param file The file to upload
 * @param uploadAPI The API object that has uploadImage method (defaults to common uploadAPI)
 * @param onProgress Optional callback for tracking upload progress
 * @param abortSignal Optional AbortSignal for cancelling the upload
 * @returns Promise resolving to the URL of the uploaded image
 */
export const handleImageUpload = async (
  file,
  apiToUse = uploadAPI,
  onProgress,
  abortSignal
) => {
  // Validate file
  if (!file) {
    throw new Error("No file provided");
  }

  if (!apiToUse || typeof apiToUse.uploadImage !== "function") {
    throw new Error("Valid uploadAPI with uploadImage method required");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error(
      `File size exceeds maximum allowed (${MAX_FILE_SIZE / (1024 * 1024)}MB)`
    );
  }

  try {
    // Simulate upload progress
    for (let progress = 0; progress <= 90; progress += 10) {
      if (abortSignal?.aborted) {
        throw new Error("Upload cancelled");
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
      onProgress?.({ progress });
    }

    // 실제 서버 업로드
    const response = await apiToUse.uploadImage(file);

    if (abortSignal?.aborted) {
      throw new Error("Upload cancelled");
    }

    if (response.status === 200 || response.status === 201) {
      onProgress?.({ progress: 100 });

      // 서버 공통 응답 포맷까지 고려해서 URL 추출
      const data = response.data || {};
      const nestedData = data.data || {};

      // 디버깅용 로그 (응답 구조 확인)
      // console.log("[Editor Image Upload] raw response:", response);
      // console.log("[Editor Image Upload] data:", data);
      // console.log("[Editor Image Upload] nested data:", nestedData);

      // 가능한 키들에서 이미지 URL 탐색
      const imageUrl =
        data.imageUrl ||
        data.url ||
        nestedData.imageUrl ||
        nestedData.url;

      if (!imageUrl) {
        // console.error(
        //   "[Editor Image Upload] Could not find URL. Keys:",
        //   Object.keys(data),
        //   Object.keys(nestedData)
        // );
        throw new Error("No image URL returned from server");
      }

      // 상대경로 그대로 반환 (/img/uploads/filename 형태)
      return imageUrl;
    } else {
      throw new Error("Upload failed");
    }
  } catch (error) {
    console.error("Image upload failed:", error);
    throw error;
  }
};

/**
 * Converts a File to base64 string
 * @param file The file to convert
 * @param abortSignal Optional AbortSignal for cancelling the conversion
 * @returns Promise resolving to the base64 representation of the file
 */
export const convertFileToBase64 = (file, abortSignal) => {
  if (!file) {
    return Promise.reject(new Error("No file provided"));
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    const abortHandler = () => {
      reader.abort();
      reject(new Error("Upload cancelled"));
    };

    if (abortSignal) {
      abortSignal.addEventListener("abort", abortHandler);
    }

    reader.onloadend = () => {
      if (abortSignal) {
        abortSignal.removeEventListener("abort", abortHandler);
      }

      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to convert File to base64"));
      }
    };

    reader.onerror = (error) =>
      reject(new Error(`File reading error: ${error}`));
    reader.readAsDataURL(file);
  });
};

/**
 * Converts image URLs to ensure they work with the current server setup
 * @param imageUrl The image URL to convert
 * @returns The converted image URL
 */
export const convertImageUrl = (imageUrl) => {
  if (!imageUrl) return imageUrl;

  // 이미 절대 URL인 경우 그대로 반환 (S3 등)
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }

  // // 기존 /img/board/op_ex/ 경로를 /img/uploads/로 변환 (레거시)
  // if (imageUrl.startsWith("/img/board/op_ex/")) {
  //   return imageUrl.replace("/img/board/op_ex/", "/img/uploads/");
  // }

  // 백엔드 업로드 경로(/uploads/...)인 경우 백엔드 API URL과 결합
  if (imageUrl.startsWith("/uploads/")) {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
    // API URL에서 /api 제거 (정적 파일은 /api 없이 서빙됨)
    const baseUrl = apiUrl.replace(/\/api$/, "");
    return `${baseUrl}${imageUrl}`;
  }

  // 다른 상대 경로인 경우 그대로 반환
  return imageUrl;
};
