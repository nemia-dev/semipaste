export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** Date with time (isoformat) */
  DateTime: { input: unknown; output: unknown; }
  /**
   *
   * 		Errors messages and codes mapped to
   * 		fields or non fields errors.
   * 		Example:
   * 		{
   * 			field_name: [
   * 				{
   * 					"message": "error message",
   * 					"code": "error_code"
   * 				}
   * 			],
   * 			other_field: [
   * 				{
   * 					"message": "error message",
   * 					"code": "error_code"
   * 				}
   * 			],
   * 			nonFieldErrors: [
   * 				{
   * 					"message": "error message",
   * 					"code": "error_code"
   * 				}
   * 			]
   * 		}
   * 		
   */
  ExpectedError: { input: unknown; output: unknown; }
  /** Represents a file upload. */
  Upload: { input: unknown; output: unknown; }
};

export type AccountVerified = {
  __typename?: 'AccountVerified';
  message: Scalars['String']['output'];
};

export type AddAttachmentInput = {
  description: Scalars['String']['input'];
  image: Scalars['Upload']['input'];
  token: Scalars['String']['input'];
};

export type AddTagToPasteInput = {
  pasteId: Scalars['Int']['input'];
  tagName: Scalars['String']['input'];
};

export type AddTagToPasteResult = EmptyTagNameError | OperationFailedError | PasteNotFoundError | TagAddedToPaste | TagAlreadyAssignedError | ValidationError;

export type AddUserInput = {
  confirmPassword: Scalars['String']['input'];
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type AddUserResult = EmailAlreadyExistsError | EmailSendingError | InvalidEmailError | OperationFailedError | PasswordsNotMatchError | UserAlreadyExistsError | UserCreated | ValidationError;

export type AppUser = {
  __typename?: 'AppUser';
  description: Scalars['String']['output'];
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isSuperuser: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  username: Scalars['String']['output'];
};

export type AttachmentDeleted = {
  __typename?: 'AttachmentDeleted';
  message: Scalars['String']['output'];
};

export type AttachmentNotFoundError = Error & {
  __typename?: 'AttachmentNotFoundError';
  message: Scalars['String']['output'];
};

export type AttachmentType = {
  __typename?: 'AttachmentType';
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  image: DjangoImageType;
  url: Scalars['String']['output'];
};

export type AttachmentUploadExpiredError = Error & {
  __typename?: 'AttachmentUploadExpiredError';
  message: Scalars['String']['output'];
};

export type AttachmentUploadResult = AttachmentUploadExpiredError | AttachmentUploaded | InvalidAttachmentTokenError | OperationFailedError;

export type AttachmentUploaded = {
  __typename?: 'AttachmentUploaded';
  attachment: AttachmentType;
  message: Scalars['String']['output'];
};

export type CreatePasteInput = {
  expireAfter: PasteExpireOption;
  language?: Scalars['String']['input'];
  tags?: Array<Scalars['String']['input']>;
  text: Scalars['String']['input'];
  title: Scalars['String']['input'];
  visible?: Scalars['Boolean']['input'];
};

export type CreatePasteResult = EmptyPasteTextError | EmptyPasteTitleError | OperationFailedError | PasteCreated | ValidationError;

export type DeleteAttachmentInput = {
  attachmentId: Scalars['Int']['input'];
};

export type DeleteAttachmentResult = AttachmentDeleted | AttachmentNotFoundError | NotAuthenticatedError | OperationFailedError | PermissionDeniedError;

export type DeletePasteInput = {
  pasteId: Scalars['Int']['input'];
};

export type DeletePasteResult = NotAuthenticatedError | OperationFailedError | PasteDeleted | PasteNotFoundError | PastePermissionDeniedError;

export type DeleteTagInput = {
  tagName: Scalars['String']['input'];
};

export type DeleteTagResult = NotAuthenticatedError | OperationFailedError | PermissionDeniedError | TagDeleted | TagNotFoundError;

export type DeleteUserResult = OperationFailedError | PermissionDeniedError | UserDeleted | UserNotFoundError;

export type DjangoImageType = {
  __typename?: 'DjangoImageType';
  height: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  path: Scalars['String']['output'];
  size: Scalars['Int']['output'];
  url: Scalars['String']['output'];
  width: Scalars['Int']['output'];
};

export type DjangoModelType = {
  __typename?: 'DjangoModelType';
  pk: Scalars['ID']['output'];
};

export type EditPasteInput = {
  expireAfter?: InputMaybe<PasteExpireOption>;
  language?: InputMaybe<Scalars['String']['input']>;
  pasteId: Scalars['Int']['input'];
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  text?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  visible?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EditPasteResult = EmptyPasteTextError | EmptyPasteTitleError | OperationFailedError | PasteNotFoundError | PastePermissionDeniedError | PasteUpdated | ValidationError;

export type EditUserInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['Int']['input'];
  lastName?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
};

export type EditUserResult = AppUser | EmailAlreadyExistsError | InvalidEmailError | NotAuthenticatedError | OperationFailedError | PermissionDeniedError | UserAlreadyExistsError | UserNotFoundError | ValidationError;

export type EmailAlreadyExistsError = Error & {
  __typename?: 'EmailAlreadyExistsError';
  message: Scalars['String']['output'];
};

export type EmailSendingError = Error & {
  __typename?: 'EmailSendingError';
  message: Scalars['String']['output'];
};

export type EmptyPasteTextError = Error & {
  __typename?: 'EmptyPasteTextError';
  message: Scalars['String']['output'];
};

export type EmptyPasteTitleError = Error & {
  __typename?: 'EmptyPasteTitleError';
  message: Scalars['String']['output'];
};

export type EmptyTagNameError = Error & {
  __typename?: 'EmptyTagNameError';
  message: Scalars['String']['output'];
};

export type Error = {
  message: Scalars['String']['output'];
};

export type ExploreLanguage = {
  __typename?: 'ExploreLanguage';
  language: Scalars['String']['output'];
  pasteCount: Scalars['Int']['output'];
};

export type ExplorePastes = {
  __typename?: 'ExplorePastes';
  featuredPaste?: Maybe<PasteBinType>;
  page: Scalars['Int']['output'];
  pageSize: Scalars['Int']['output'];
  pastes: Array<PasteBinType>;
  popularLanguages: Array<ExploreLanguage>;
  stats: ExploreStats;
  totalCount: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
  trendingTags: Array<ExploreTag>;
};

export type ExploreStats = {
  __typename?: 'ExploreStats';
  contributors: Scalars['Int']['output'];
  totalLikes: Scalars['Int']['output'];
  totalPastes: Scalars['Int']['output'];
};

export type ExploreTag = {
  __typename?: 'ExploreTag';
  name: Scalars['String']['output'];
  pasteCount: Scalars['Int']['output'];
};

export type InvalidAttachmentTokenError = Error & {
  __typename?: 'InvalidAttachmentTokenError';
  message: Scalars['String']['output'];
};

export type InvalidEmailError = Error & {
  __typename?: 'InvalidEmailError';
  message: Scalars['String']['output'];
};

export type InvalidOrExpiredTokenError = Error & {
  __typename?: 'InvalidOrExpiredTokenError';
  message: Scalars['String']['output'];
};

export type Language = {
  __typename?: 'Language';
  label: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  addAttachment: AttachmentUploadResult;
  addTagToPaste: AddTagToPasteResult;
  addUser: AddUserResult;
  createPaste: CreatePasteResult;
  deleteAttachment: DeleteAttachmentResult;
  deletePaste: DeletePasteResult;
  deleteTag: DeleteTagResult;
  deleteUser: DeleteUserResult;
  editPaste: EditPasteResult;
  editUser: EditUserResult;
  ratePaste: RatePasteResult;
  /**
   * ### refreshToken to generate a new login token:
   *
   *     *Use this only if `JWT_LONG_RUNNING_REFRESH_TOKEN` is True*
   *
   *     using the refresh-token you already got during authorization, and
   *     obtain a brand-new token (and possibly a new refresh token if you
   *     revoked the previous). This is an alternative to log in when your
   *     token expired.
   *
   */
  refreshToken: ObtainJsonWebTokenType;
  removePasteRating: RemovePasteRatingResult;
  removeTagFromPaste: RemoveTagFromPasteResult;
  reportPaste: ReportPasteResult;
  reportUser: ReportUserResult;
  requestPasswordReset: RequestPasswordResetResult;
  resetPassword: ResetPasswordResult;
  /**
   * Obtain JSON web token for given user.
   *
   *     Allow to perform login with different fields, The fields are defined
   *     on settings.
   *
   *     Not verified users can log in by default. This can be changes on
   *     settings.
   *
   *     If user is archived, make it unarchived and return
   *     `unarchiving=True` on OutputBase.
   *
   */
  tokenAuth: ObtainJsonWebTokenType;
  verifyAccount: VerifyAccountResult;
  /**
   * ### Checks if a token is not expired and correct.
   *
   *     *Note that this is not for refresh tokens.*
   *
   */
  verifyToken: VerifyTokenType;
};


export type MutationAddAttachmentArgs = {
  input: AddAttachmentInput;
};


export type MutationAddTagToPasteArgs = {
  input: AddTagToPasteInput;
};


export type MutationAddUserArgs = {
  input: AddUserInput;
};


export type MutationCreatePasteArgs = {
  dataInput: CreatePasteInput;
};


export type MutationDeleteAttachmentArgs = {
  dataInput: DeleteAttachmentInput;
};


export type MutationDeletePasteArgs = {
  dataInput: DeletePasteInput;
};


export type MutationDeleteTagArgs = {
  dataInput: DeleteTagInput;
};


export type MutationDeleteUserArgs = {
  input: UserIdInput;
};


export type MutationEditPasteArgs = {
  dataInput: EditPasteInput;
};


export type MutationEditUserArgs = {
  dataInput: EditUserInput;
};


export type MutationRatePasteArgs = {
  dataInput: RatePasteInput;
};


export type MutationRefreshTokenArgs = {
  refreshToken: Scalars['String']['input'];
  revokeRefreshToken: Scalars['Boolean']['input'];
};


export type MutationRemovePasteRatingArgs = {
  dataInput: RemovePasteRatingInput;
};


export type MutationRemoveTagFromPasteArgs = {
  dataInput: RemoveTagFromPasteInput;
};


export type MutationReportPasteArgs = {
  dataInput: ReportPasteInput;
};


export type MutationReportUserArgs = {
  dataInput: ReportUserInput;
};


export type MutationRequestPasswordResetArgs = {
  dataInput: RequestPasswordResetInput;
};


export type MutationResetPasswordArgs = {
  dataInput: ResetPasswordInput;
};


export type MutationTokenAuthArgs = {
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
};


export type MutationVerifyAccountArgs = {
  dataInput: VerifyAccountInput;
};


export type MutationVerifyTokenArgs = {
  token: Scalars['String']['input'];
};

export type NotAuthenticatedError = Error & {
  __typename?: 'NotAuthenticatedError';
  message: Scalars['String']['output'];
};

/**
 *
 *     encapsulates token data, and refresh token data if `JWT_LONG_RUNNING_REFRESH_TOKEN` is on.
 *     with an output interface.
 *
 */
export type ObtainJsonWebTokenType = OutputInterface & {
  __typename?: 'ObtainJSONWebTokenType';
  errors?: Maybe<Scalars['ExpectedError']['output']>;
  refreshToken?: Maybe<RefreshTokenType>;
  success: Scalars['Boolean']['output'];
  token?: Maybe<TokenType>;
  user?: Maybe<UserType>;
};

export type OperationFailedError = Error & {
  __typename?: 'OperationFailedError';
  message: Scalars['String']['output'];
};

export type OutputInterface = {
  errors?: Maybe<Scalars['ExpectedError']['output']>;
  success: Scalars['Boolean']['output'];
};

export type PasswordChanged = {
  __typename?: 'PasswordChanged';
  message: Scalars['String']['output'];
};

export type PasswordResetRequested = {
  __typename?: 'PasswordResetRequested';
  message: Scalars['String']['output'];
};

export type PasswordsNotMatchError = Error & {
  __typename?: 'PasswordsNotMatchError';
  message: Scalars['String']['output'];
};

export type PasteBinType = {
  __typename?: 'PasteBinType';
  attachments: Array<AttachmentType>;
  author?: Maybe<AppUser>;
  createdAt: Scalars['DateTime']['output'];
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  language: Scalars['String']['output'];
  ratingStatus: PasteRatingStatus;
  tags: Array<PasteTagType>;
  text: Scalars['String']['output'];
  title: Scalars['String']['output'];
  visible: Scalars['Boolean']['output'];
};

export type PasteCreated = {
  __typename?: 'PasteCreated';
  attachmentToken: Scalars['String']['output'];
  message: Scalars['String']['output'];
  paste: PasteBinType;
};

export type PasteDeleted = {
  __typename?: 'PasteDeleted';
  message: Scalars['String']['output'];
};

export enum PasteExpireOption {
  Day = 'DAY',
  Hour = 'HOUR',
  Min = 'MIN',
  Month = 'MONTH',
  Never = 'NEVER',
  Week = 'WEEK',
  Year = 'YEAR'
}

export enum PasteFeedMode {
  Hot = 'HOT',
  Latest = 'LATEST',
  Top = 'TOP'
}

export enum PasteFeedPeriod {
  All = 'ALL',
  Month = 'MONTH',
  Today = 'TODAY',
  Week = 'WEEK',
  Year = 'YEAR'
}

export type PasteNotFoundError = Error & {
  __typename?: 'PasteNotFoundError';
  message: Scalars['String']['output'];
};

export type PastePermissionDeniedError = Error & {
  __typename?: 'PastePermissionDeniedError';
  message: Scalars['String']['output'];
};

export type PasteRated = {
  __typename?: 'PasteRated';
  message: Scalars['String']['output'];
  status: PasteRatingStatus;
};

export type PasteRatingRemoved = {
  __typename?: 'PasteRatingRemoved';
  message: Scalars['String']['output'];
  status: PasteRatingStatus;
};

export type PasteRatingStatus = {
  __typename?: 'PasteRatingStatus';
  dislikes: Scalars['Int']['output'];
  isRated: Scalars['Boolean']['output'];
  likes: Scalars['Int']['output'];
  totalRating: Scalars['Int']['output'];
  value?: Maybe<Scalars['Int']['output']>;
};

export type PasteReportType = {
  __typename?: 'PasteReportType';
  author: AppUser;
  id: Scalars['ID']['output'];
  paste?: Maybe<PasteBinType>;
  reason: Scalars['String']['output'];
};

export type PasteReported = {
  __typename?: 'PasteReported';
  message: Scalars['String']['output'];
};

export type PasteTagType = {
  __typename?: 'PasteTagType';
  activePasteBins: Array<PasteBinType>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type PasteUpdated = {
  __typename?: 'PasteUpdated';
  message: Scalars['String']['output'];
  paste: PasteBinType;
};

export type PermissionDeniedError = Error & {
  __typename?: 'PermissionDeniedError';
  message: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  activePasteBins: Array<PasteBinType>;
  adminPasteBins: Array<PasteBinType>;
  expiredPasteBins: Array<PasteBinType>;
  explorePastes: ExplorePastes;
  languages: Array<Language>;
  me: UserType;
  pasteReports: Array<PasteReportType>;
  pasteTags: Array<PasteTagType>;
  /** Returns the current user if he is not anonymous. */
  publicUser?: Maybe<UserType>;
  userReports: Array<UserReportType>;
};


export type QueryActivePasteBinsArgs = {
  mode?: PasteFeedMode;
  period?: PasteFeedPeriod;
};


export type QueryExplorePastesArgs = {
  language?: InputMaybe<Scalars['String']['input']>;
  mode?: PasteFeedMode;
  page?: Scalars['Int']['input'];
  pageSize?: Scalars['Int']['input'];
  period?: PasteFeedPeriod;
  search?: InputMaybe<Scalars['String']['input']>;
  tag?: InputMaybe<Scalars['String']['input']>;
};

export type RatePasteInput = {
  pasteId: Scalars['Int']['input'];
  value: RatingValue;
};

export type RatePasteResult = NotAuthenticatedError | OperationFailedError | PasteNotFoundError | PasteRated | ValidationError;

export enum RatingValue {
  Dislike = 'DISLIKE',
  Like = 'LIKE'
}

/**
 *
 * Refresh token can be used to obtain a new token instead of log in again
 * when the token expires.
 *
 * *This is only used if `JWT_LONG_RUNNING_REFRESH_TOKEN` is set to True.*
 *
 */
export type RefreshTokenType = {
  __typename?: 'RefreshTokenType';
  created: Scalars['DateTime']['output'];
  expiresAt: Scalars['DateTime']['output'];
  isExpired: Scalars['Boolean']['output'];
  revoked?: Maybe<Scalars['DateTime']['output']>;
  /** randomly generated token that is attached to a FK user. */
  token: Scalars['String']['output'];
};

export type RemovePasteRatingInput = {
  pasteId: Scalars['Int']['input'];
};

export type RemovePasteRatingResult = NotAuthenticatedError | OperationFailedError | PasteNotFoundError | PasteRatingRemoved;

export type RemoveTagFromPasteInput = {
  pasteId: Scalars['Int']['input'];
  tagName: Scalars['String']['input'];
};

export type RemoveTagFromPasteResult = NotAuthenticatedError | OperationFailedError | PasteNotFoundError | PermissionDeniedError | TagNotFoundError | TagRemovedFromPaste;

export type ReportPasteInput = {
  pasteId: Scalars['Int']['input'];
  reason: Scalars['String']['input'];
};

export type ReportPasteResult = NotAuthenticatedError | OperationFailedError | PasteNotFoundError | PasteReported | ValidationError;

export type ReportUserInput = {
  reason: Scalars['String']['input'];
  userId: Scalars['Int']['input'];
};

export type ReportUserResult = NotAuthenticatedError | OperationFailedError | UserNotFoundError | UserReported | ValidationError;

export type RequestPasswordResetInput = {
  email: Scalars['String']['input'];
};

export type RequestPasswordResetResult = InvalidEmailError | OperationFailedError | PasswordResetRequested;

export type ResetPasswordInput = {
  confirmNewPassword: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

export type ResetPasswordResult = InvalidOrExpiredTokenError | PasswordChanged | PasswordsNotMatchError | ValidationError;

export type TagAddedToPaste = {
  __typename?: 'TagAddedToPaste';
  message: Scalars['String']['output'];
  tag: PasteTagType;
};

export type TagAlreadyAssignedError = Error & {
  __typename?: 'TagAlreadyAssignedError';
  message: Scalars['String']['output'];
};

export type TagDeleted = {
  __typename?: 'TagDeleted';
  message: Scalars['String']['output'];
};

export type TagNotFoundError = Error & {
  __typename?: 'TagNotFoundError';
  message: Scalars['String']['output'];
};

export type TagRemovedFromPaste = {
  __typename?: 'TagRemovedFromPaste';
  message: Scalars['String']['output'];
};

/**
 *
 * the data that was used to create the token.
 *
 */
export type TokenPayloadType = {
  __typename?: 'TokenPayloadType';
  /** when the token will be expired */
  exp: Scalars['DateTime']['output'];
  /** when the token was created */
  origIat: Scalars['DateTime']['output'];
  username: Scalars['String']['output'];
};

/**
 *
 * encapsulates the token with the payload that was used to create the token.
 *
 */
export type TokenType = {
  __typename?: 'TokenType';
  payload: TokenPayloadType;
  /** The encoded payload, namely a token. */
  token: Scalars['String']['output'];
};

export type UserAlreadyExistsError = Error & {
  __typename?: 'UserAlreadyExistsError';
  message: Scalars['String']['output'];
};

export type UserCreated = {
  __typename?: 'UserCreated';
  message: Scalars['String']['output'];
  user: AppUser;
};

export type UserDeleted = {
  __typename?: 'UserDeleted';
  message: Scalars['String']['output'];
};

export type UserIdInput = {
  id: Scalars['Int']['input'];
};

export type UserNotFoundError = Error & {
  __typename?: 'UserNotFoundError';
  message: Scalars['String']['output'];
};

export type UserReportType = {
  __typename?: 'UserReportType';
  author: AppUser;
  id: Scalars['ID']['output'];
  reason: Scalars['String']['output'];
  user?: Maybe<AppUser>;
};

export type UserReported = {
  __typename?: 'UserReported';
  message: Scalars['String']['output'];
};

export type UserStatusType = {
  __typename?: 'UserStatusType';
  archived: Scalars['Boolean']['output'];
  verified: Scalars['Boolean']['output'];
};

export type UserType = {
  __typename?: 'UserType';
  archived: Scalars['Boolean']['output'];
  dateJoined: Scalars['DateTime']['output'];
  email: Scalars['String']['output'];
  firstName?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  isStaff: Scalars['Boolean']['output'];
  isSuperuser: Scalars['Boolean']['output'];
  lastLogin?: Maybe<Scalars['DateTime']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  logentrySet: Array<DjangoModelType>;
  status: UserStatusType;
  username: Scalars['String']['output'];
  verified: Scalars['Boolean']['output'];
};

export type ValidationError = Error & {
  __typename?: 'ValidationError';
  field?: Maybe<Scalars['String']['output']>;
  message: Scalars['String']['output'];
};

export type VerifyAccountInput = {
  token: Scalars['String']['input'];
};

export type VerifyAccountResult = AccountVerified | InvalidOrExpiredTokenError;

export type VerifyTokenType = OutputInterface & {
  __typename?: 'VerifyTokenType';
  errors?: Maybe<Scalars['ExpectedError']['output']>;
  success: Scalars['Boolean']['output'];
  token?: Maybe<TokenType>;
  user?: Maybe<UserType>;
};
