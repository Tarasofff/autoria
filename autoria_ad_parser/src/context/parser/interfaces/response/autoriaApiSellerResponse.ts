export interface AutoriaApiSellerResponse {
  autoCityData: object;
  type: string;
  userData: {
    user_id: string;
    user_id_parent: string;
    email: string;
    email_normalized: string;
    email_normalized_orig: string;
    email_verified: string;
    state_id: string;
    city_id: string;
    name: string;
    middle_name: string | null;
    second_name: string | null;
    registered_date: string;
    full_profile: string;
    lang_id: string;
    avatar_exists: boolean;
    avatar: null;
    user_blocked: string[];
    project_id: string;
    first_name: string;
    registeredDateFormated: string;
  };
  phones: [
    {
      user_id: number;
      region_code_size: number;
      prio: number;
      phone_number: string;
      phone_id: number;
      phone_formatted: string;
      phone_code: string;
      phone: string;
      is_mobile: number;
      country_code: string;
      checked: string;
      additional_data: {
        phone_id: string;
        call_till: string;
        call_name: string;
        call_from: string;
      };
    }
  ];
  social: {
    google: {
      stat_id: string;
      type_id: string;
      user_id: string;
      link: string;
      is_checked: string;
      is_deleted: string;
      add_date: string;
      edit_date: string;
      uid: string;
      access_token: string;
      token_expired_date: string;
      parsed_status: string;
      last_parsed_date: string | null;
      type_name: string;
    };
  };
  minisite: string;
  salon: object;
  tags: {
    contactViaEmail: boolean;
    hideAdsStatus: boolean;
    hideRegistration: boolean;
    showPage: boolean;
    newsLetters: {
      isActive: boolean;
      langId: number;
      email: string;
    };
    isCardPayer: boolean;
  };
  isAutoseller: boolean;
  isLeasing: number;
  lastVisit: string;
  countOfSoldAuto: number;
  registrationNumberMonths: number;
  usingSite: string;
  publishedAt: string;
  company: object;
  countOfActiveAuto: number;
  city: {
    langId: number;
    cityId: number;
    stateId: number;
    name: string;
    eng: string;
    engName: string;
    declension: string;
  };
  state: any | null;
}
