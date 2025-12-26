"use client";
import styles from "@/components/layout/detail.module.css";
import Link from "next/link";
import Image from "next/image";
import SubmitButton from "@/components/form/SubmitButton";
import CancelButton from "@/components/form/CancelButton";
import { SimpleEditor } from "@/components/editor/templates";
import { BOARD_TITLES } from "@/lib/constants/boardConstants";
import { useBoardForm } from "@/hooks/useBoardForm";
import CommonFields from "./_components/CommonFields";
// import EventFields from "./_components/EventFields";
// import YoutubeFields from "./_components/YoutubeFields";
import NewsFields from "./_components/NewsFields";
// import ReviewFields from "./_components/ReviewFields";
import BnfFields from "./_components/BnfFields";
import PopupFields from "./_components/PopupFields"; 
import LandingFields from "./_components/LandingFields";

export default function BoardFormPage() {
  const {
    code,
    seq,
    listUrl,
    fileInputRef,
    landingImageFileInputRef,
    bnfBeforeFileInputRef,
    bnfAfterFileInputRef,
    content,
    setContent,
    formData,
    existingFiles,
    handleInputChange,
    handleThumbnailChange,
    handleLandingImageChange,
    handleBnfBeforeChange,
    handleBnfAfterChange,
    handleAttachmentChange,
    removeNewThumbnail,
    removeNewLandingImage,
    removeBnfBefore,
    removeBnfAfter,
    handleSubmit,
    goToList,
  } = useBoardForm();

  return (
    <>
      <div className="cont_box">
        <h3 className="title">{BOARD_TITLES[code]}</h3>
        <div className={styles.card}>
          <div className={styles.card_item}>
            <div className={styles.title_box}>
              <Link href={listUrl} className={styles.prev_btn}>
                <p>
                  <Image
                    src="/page_left.png"
                    alt="이전 페이지"
                    width={24}
                    height={24}
                  />
                </p>
                <h4 className={styles.card_title}>{seq ? "수정" : "등록"}</h4>
              </Link>
              <div className={styles.util_box}>
                <div className={styles.write_btn_box}>
                  <CancelButton
                    text="취소"
                    className="cancel"
                    onClick={goToList}
                  />
                  <SubmitButton
                    text={seq ? "수정" : "등록"}
                    className="submit"
                    icon="/replay_btn.png"
                    onClick={handleSubmit}
                  />
                </div>
              </div>
            </div>
            <div className="detail_main_box">
              <CommonFields
                code={code}
                formData={formData}
                handleInputChange={handleInputChange}
                handleThumbnailChange={handleThumbnailChange}
                removeNewThumbnail={removeNewThumbnail}
                fileInputRef={fileInputRef}
                existingThumbnail={existingFiles.thumbnail}
              />

              {code === "BNF" && (
                <BnfFields
                  formData={formData}
                  handleInputChange={handleInputChange}
                  handleBnfBeforeChange={handleBnfBeforeChange}
                  handleBnfAfterChange={handleBnfAfterChange}
                  removeBnfBefore={removeBnfBefore}
                  removeBnfAfter={removeBnfAfter}
                  bnfBeforeFileInputRef={bnfBeforeFileInputRef}
                  bnfAfterFileInputRef={bnfAfterFileInputRef}
                  existingBnfBefore={existingFiles.bnfBefore}
                  existingBnfAfter={existingFiles.bnfAfter}
                />
              )}

              {code === "POPUP" && (
                <PopupFields
                  formData={formData}
                  handleInputChange={handleInputChange}
                />
              )}

              {code === "LANDING" && (
                <LandingFields
                  formData={formData}
                  handleInputChange={handleInputChange}
                  handleThumbnailChange={handleThumbnailChange}
                  removeNewThumbnail={removeNewThumbnail}
                  fileInputRef={fileInputRef}
                  existingThumbnail={existingFiles.thumbnail}
                  landingImageFileInputRef={landingImageFileInputRef}
                  handleLandingImageChange={handleLandingImageChange}
                  removeNewLandingImage={removeNewLandingImage}
                  existingLandingImage={existingFiles.landingImage}
                />
              )}

              {code === "NEWS" && (
                <NewsFields
                  formData={formData}
                  handleInputChange={handleInputChange}
                />
              )}
            </div>

            {code !== 'LANDING' && (
              <div className={styles.note_box}>
                <SimpleEditor content={content} onChange={setContent} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
