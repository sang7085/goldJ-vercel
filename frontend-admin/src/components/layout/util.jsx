"use client";
import Link from "next/link";
import styles from "@/styles/components/layout/Util.module.css";
import { useAuth } from "@/hooks/useAuth";

export default function Util() {
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    if (confirm("로그아웃하시겠습니까?")) {
      await logout();
    }
  };

  return (
    <nav className={styles.util + " box_shodow"}>
      <h3>{user ? `${user.name}님 환영합니다.` : "환영합니다."}</h3>
      <ul className={styles.nav_btn_list}>
        <li>
          <Link href="https://goldjclinic.com/" target="_blank">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#5f6368"
            >
              <path d="M94.62-197.69v-578.47q0-25.3 17.73-43.03t43.03-17.73h258.47q25.3 0 43.03 17.73t17.73 43.03v99.24h330.01q25.3 0 43.03 17.73t17.73 43.03v418.47q0 25.3-17.73 43.04-17.73 17.73-43.03 17.73H155.38q-25.3 0-43.03-17.73-17.73-17.74-17.73-43.04Zm59.99.77h100.01v-100H154.61v100Zm0-160h100.01v-100H154.61v100Zm0-160h100.01v-100H154.61v100Zm0-160h100.01v-100H154.61v100Zm160 480h100.01v-100H314.61v100Zm0-160h100.01v-100H314.61v100Zm0-160h100.01v-100H314.61v100Zm0-160h100.01v-100H314.61v100Zm160 480h330.78v-420H474.61v100h87.7v60h-87.7v100h87.7v60h-87.7v100Zm175.39-260v-60h60v60h-60Zm0 160v-60h60v60h-60Z"></path>
            </svg>{" "}
            <p>운영 홈페이지 바로가기</p>
          </Link>
        </li>
        <li>|</li>
        <li>
          <Link
            href="/"
            onClick={handleLogout}
            className={styles.logout_button}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#5f6368"
            >
              <path d="M212.31-140Q182-140 161-161q-21-21-21-51.31v-535.38Q140-778 161-799q21-21 51.31-21h238.08q12.76 0 21.38 8.62 8.61 8.61 8.61 21.38t-8.61 21.38q-8.62 8.62-21.38 8.62H212.31q-4.62 0-8.46 3.85-3.85 3.84-3.85 8.46v535.38q0 4.62 3.85 8.46 3.84 3.85 8.46 3.85h238.08q12.76 0 21.38 8.62 8.61 8.61 8.61 21.38t-8.61 21.38q-8.62 8.62-21.38 8.62H212.31Zm492.38-310H393.85q-12.77 0-21.39-8.62-8.61-8.61-8.61-21.38t8.61-21.38q8.62-8.62 21.39-8.62h310.84l-76.92-76.92q-8.31-8.31-8.5-20.27-.19-11.96 8.5-21.27 8.69-9.31 21.08-9.62 12.38-.3 21.69 9l123.77 123.77q10.84 10.85 10.84 25.31 0 14.46-10.84 25.31L670.54-330.92q-8.92 8.92-21.19 8.8-12.27-.11-21.58-9.42-8.69-9.31-8.38-21.38.3-12.08 9-20.77l76.3-76.31Z"></path>
            </svg>{" "}
            <p>관리자 로그아웃</p>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
