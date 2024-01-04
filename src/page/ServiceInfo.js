import React from "react";
import Footer from "../components/Footer";

const ServiceInfo = () => {
  return (
    <div className="sm:px-20 grid place-items-center font-bold">
      <div className="text-xl mb-10">WHAT IS STUDY FLEX?</div>
      <div className="mb-10">
        <img src="study-flex.png"></img>
      </div>
      <div className="grid place-items-center">
        <div className="text-3xl font-bold grid justify-items-center">
          <p className="mb-5">대학생활의 꽃,</p>
          <p>그룹 스터디</p>
        </div>
        <div className="text-black/50 m-10">
          <div className="grid justify-items-center mb-10">
            <p>스터디 플렉스는 대학생 모두가</p>
            <p>자유롭게 만들고, 참여하고, 성장할 수 있는</p>
            <p>그룹 스터디 지원 플랫폼 입니다.</p>
          </div>
          <div className="grid justify-items-center mb-10">
            <p>우리 캠퍼스 내에서 나와 같은 목표를 가진</p>
            <p>학우들과 함께 체계적으로 성장할 수 있는,</p>
            <p>나아가 학교 내 학구열에도 좋은 영향을 연결하는 것이</p>
            <p>스터디 플렉스의 미션입니다.</p>
          </div>
          <div className="mb-10">
            <p className="text-[70px] text-mainColor ml-7">1</p>
            <div className="grid justify-items-center">
              <p>대학교 웹메일 인증 방식으로 철저히 검증된</p>
              <p>사용자들만 오직 실명을 바탕으로 참여해요.</p>
            </div>
          </div>
          <div className="mb-10">
            <p className="text-[70px] text-mainColor ml-7">2</p>
            <div className="grid justify-items-center">
              <p>팀원들과 함께 스터디 완료 표시를 하면서</p>
              <p>팀별 진도율도 올리고 학구열도 올려봐요.</p>
            </div>
          </div>
          <div className="mb-10">
            <p className="text-[70px] text-mainColor ml-7">3</p>
            <div className="grid justify-items-center">
              <p>스터디 플렉스가 지원하는 다양한 기능들로</p>
              <p>스터디 일정 및 진도를 관리하고</p>
              <p>다른 팀과 선의의 경쟁도 펼칠 수 있어요.</p>
            </div>
          </div>
        </div>
        <div className="grid justify-items-center">
          <div className="grid justify-items-center mb-10">
            <p className="mb-5">본 서비스는 UMC 5기의 겨울방학 프로젝트로</p>
            <p>김이안(PM), 이나경(Design), 조주희(FE),</p>
            <p>송강규(FE), 구윤찬(FE), 강예은(BE),</p>
            <p>김새봄(BE), 조수훈(BE), 손창민(BE) 이 </p>
            개발한 플랫폼입니다.
          </div>
          <div className="mb-10">
            <p>실제로 누군가에게 도움이 되고 필요가 되는</p>
            <p>서비스가 유지될 수 있도록 노력하겠습니다.</p>
          </div>
          <div>감사합니다.</div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ServiceInfo;
