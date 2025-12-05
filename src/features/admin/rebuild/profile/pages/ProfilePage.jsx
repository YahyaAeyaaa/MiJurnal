import React from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import { CARD_STYLES } from "../../../tentang/constants/tentangConstants";
import ActionButtons from "../../../tentang/components/ActionButtons";
import UserProfileDetail from "../components/UserProfileDetail";

import userProfile from "../data/userProfile.json";

const ProfilePage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      <BreadCrumbs />

      <UserProfileDetail user={userProfile} />

      <div className={`${CARD_STYLES.ACTION} mt-5`}>
        <ActionButtons
          onCancel={() => navigate("/admin/ubah-password")}
          cancelText="Ubah Password"
          saveText="Ubah Profile"
          onSave={() => navigate("/admin/ubah-profile")}
        />
      </div>
    </div>
  );
};

export default ProfilePage;
