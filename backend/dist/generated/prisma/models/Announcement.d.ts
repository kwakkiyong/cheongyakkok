import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AnnouncementModel = runtime.Types.Result.DefaultSelection<Prisma.$AnnouncementPayload>;
export type AggregateAnnouncement = {
    _count: AnnouncementCountAggregateOutputType | null;
    _min: AnnouncementMinAggregateOutputType | null;
    _max: AnnouncementMaxAggregateOutputType | null;
};
export type AnnouncementMinAggregateOutputType = {
    id: string | null;
    title: string | null;
    region: string | null;
    status: string | null;
    noticeCategory: string | null;
    postedAt: Date | null;
    applyEndAt: Date | null;
    listingType: string | null;
    source: string | null;
    externalRef: string | null;
    url: string | null;
    pdfUrl: string | null;
    createdAt: Date | null;
};
export type AnnouncementMaxAggregateOutputType = {
    id: string | null;
    title: string | null;
    region: string | null;
    status: string | null;
    noticeCategory: string | null;
    postedAt: Date | null;
    applyEndAt: Date | null;
    listingType: string | null;
    source: string | null;
    externalRef: string | null;
    url: string | null;
    pdfUrl: string | null;
    createdAt: Date | null;
};
export type AnnouncementCountAggregateOutputType = {
    id: number;
    title: number;
    region: number;
    status: number;
    noticeCategory: number;
    postedAt: number;
    applyEndAt: number;
    listingType: number;
    source: number;
    externalRef: number;
    url: number;
    pdfUrl: number;
    createdAt: number;
    _all: number;
};
export type AnnouncementMinAggregateInputType = {
    id?: true;
    title?: true;
    region?: true;
    status?: true;
    noticeCategory?: true;
    postedAt?: true;
    applyEndAt?: true;
    listingType?: true;
    source?: true;
    externalRef?: true;
    url?: true;
    pdfUrl?: true;
    createdAt?: true;
};
export type AnnouncementMaxAggregateInputType = {
    id?: true;
    title?: true;
    region?: true;
    status?: true;
    noticeCategory?: true;
    postedAt?: true;
    applyEndAt?: true;
    listingType?: true;
    source?: true;
    externalRef?: true;
    url?: true;
    pdfUrl?: true;
    createdAt?: true;
};
export type AnnouncementCountAggregateInputType = {
    id?: true;
    title?: true;
    region?: true;
    status?: true;
    noticeCategory?: true;
    postedAt?: true;
    applyEndAt?: true;
    listingType?: true;
    source?: true;
    externalRef?: true;
    url?: true;
    pdfUrl?: true;
    createdAt?: true;
    _all?: true;
};
export type AnnouncementAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnnouncementWhereInput;
    orderBy?: Prisma.AnnouncementOrderByWithRelationInput | Prisma.AnnouncementOrderByWithRelationInput[];
    cursor?: Prisma.AnnouncementWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AnnouncementCountAggregateInputType;
    _min?: AnnouncementMinAggregateInputType;
    _max?: AnnouncementMaxAggregateInputType;
};
export type GetAnnouncementAggregateType<T extends AnnouncementAggregateArgs> = {
    [P in keyof T & keyof AggregateAnnouncement]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAnnouncement[P]> : Prisma.GetScalarType<T[P], AggregateAnnouncement[P]>;
};
export type AnnouncementGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnnouncementWhereInput;
    orderBy?: Prisma.AnnouncementOrderByWithAggregationInput | Prisma.AnnouncementOrderByWithAggregationInput[];
    by: Prisma.AnnouncementScalarFieldEnum[] | Prisma.AnnouncementScalarFieldEnum;
    having?: Prisma.AnnouncementScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AnnouncementCountAggregateInputType | true;
    _min?: AnnouncementMinAggregateInputType;
    _max?: AnnouncementMaxAggregateInputType;
};
export type AnnouncementGroupByOutputType = {
    id: string;
    title: string;
    region: string;
    status: string;
    noticeCategory: string | null;
    postedAt: Date | null;
    applyEndAt: Date | null;
    listingType: string;
    source: string;
    externalRef: string | null;
    url: string;
    pdfUrl: string | null;
    createdAt: Date;
    _count: AnnouncementCountAggregateOutputType | null;
    _min: AnnouncementMinAggregateOutputType | null;
    _max: AnnouncementMaxAggregateOutputType | null;
};
export type GetAnnouncementGroupByPayload<T extends AnnouncementGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AnnouncementGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AnnouncementGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AnnouncementGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AnnouncementGroupByOutputType[P]>;
}>>;
export type AnnouncementWhereInput = {
    AND?: Prisma.AnnouncementWhereInput | Prisma.AnnouncementWhereInput[];
    OR?: Prisma.AnnouncementWhereInput[];
    NOT?: Prisma.AnnouncementWhereInput | Prisma.AnnouncementWhereInput[];
    id?: Prisma.StringFilter<"Announcement"> | string;
    title?: Prisma.StringFilter<"Announcement"> | string;
    region?: Prisma.StringFilter<"Announcement"> | string;
    status?: Prisma.StringFilter<"Announcement"> | string;
    noticeCategory?: Prisma.StringNullableFilter<"Announcement"> | string | null;
    postedAt?: Prisma.DateTimeNullableFilter<"Announcement"> | Date | string | null;
    applyEndAt?: Prisma.DateTimeNullableFilter<"Announcement"> | Date | string | null;
    listingType?: Prisma.StringFilter<"Announcement"> | string;
    source?: Prisma.StringFilter<"Announcement"> | string;
    externalRef?: Prisma.StringNullableFilter<"Announcement"> | string | null;
    url?: Prisma.StringFilter<"Announcement"> | string;
    pdfUrl?: Prisma.StringNullableFilter<"Announcement"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Announcement"> | Date | string;
    houses?: Prisma.HouseListRelationFilter;
};
export type AnnouncementOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    noticeCategory?: Prisma.SortOrderInput | Prisma.SortOrder;
    postedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    applyEndAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    listingType?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    externalRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pdfUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    houses?: Prisma.HouseOrderByRelationAggregateInput;
};
export type AnnouncementWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AnnouncementWhereInput | Prisma.AnnouncementWhereInput[];
    OR?: Prisma.AnnouncementWhereInput[];
    NOT?: Prisma.AnnouncementWhereInput | Prisma.AnnouncementWhereInput[];
    title?: Prisma.StringFilter<"Announcement"> | string;
    region?: Prisma.StringFilter<"Announcement"> | string;
    status?: Prisma.StringFilter<"Announcement"> | string;
    noticeCategory?: Prisma.StringNullableFilter<"Announcement"> | string | null;
    postedAt?: Prisma.DateTimeNullableFilter<"Announcement"> | Date | string | null;
    applyEndAt?: Prisma.DateTimeNullableFilter<"Announcement"> | Date | string | null;
    listingType?: Prisma.StringFilter<"Announcement"> | string;
    source?: Prisma.StringFilter<"Announcement"> | string;
    externalRef?: Prisma.StringNullableFilter<"Announcement"> | string | null;
    url?: Prisma.StringFilter<"Announcement"> | string;
    pdfUrl?: Prisma.StringNullableFilter<"Announcement"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Announcement"> | Date | string;
    houses?: Prisma.HouseListRelationFilter;
}, "id">;
export type AnnouncementOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    noticeCategory?: Prisma.SortOrderInput | Prisma.SortOrder;
    postedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    applyEndAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    listingType?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    externalRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pdfUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.AnnouncementCountOrderByAggregateInput;
    _max?: Prisma.AnnouncementMaxOrderByAggregateInput;
    _min?: Prisma.AnnouncementMinOrderByAggregateInput;
};
export type AnnouncementScalarWhereWithAggregatesInput = {
    AND?: Prisma.AnnouncementScalarWhereWithAggregatesInput | Prisma.AnnouncementScalarWhereWithAggregatesInput[];
    OR?: Prisma.AnnouncementScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AnnouncementScalarWhereWithAggregatesInput | Prisma.AnnouncementScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Announcement"> | string;
    title?: Prisma.StringWithAggregatesFilter<"Announcement"> | string;
    region?: Prisma.StringWithAggregatesFilter<"Announcement"> | string;
    status?: Prisma.StringWithAggregatesFilter<"Announcement"> | string;
    noticeCategory?: Prisma.StringNullableWithAggregatesFilter<"Announcement"> | string | null;
    postedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Announcement"> | Date | string | null;
    applyEndAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Announcement"> | Date | string | null;
    listingType?: Prisma.StringWithAggregatesFilter<"Announcement"> | string;
    source?: Prisma.StringWithAggregatesFilter<"Announcement"> | string;
    externalRef?: Prisma.StringNullableWithAggregatesFilter<"Announcement"> | string | null;
    url?: Prisma.StringWithAggregatesFilter<"Announcement"> | string;
    pdfUrl?: Prisma.StringNullableWithAggregatesFilter<"Announcement"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Announcement"> | Date | string;
};
export type AnnouncementCreateInput = {
    id?: string;
    title: string;
    region: string;
    status: string;
    noticeCategory?: string | null;
    postedAt?: Date | string | null;
    applyEndAt?: Date | string | null;
    listingType?: string;
    source: string;
    externalRef?: string | null;
    url: string;
    pdfUrl?: string | null;
    createdAt?: Date | string;
    houses?: Prisma.HouseCreateNestedManyWithoutAnnouncementInput;
};
export type AnnouncementUncheckedCreateInput = {
    id?: string;
    title: string;
    region: string;
    status: string;
    noticeCategory?: string | null;
    postedAt?: Date | string | null;
    applyEndAt?: Date | string | null;
    listingType?: string;
    source: string;
    externalRef?: string | null;
    url: string;
    pdfUrl?: string | null;
    createdAt?: Date | string;
    houses?: Prisma.HouseUncheckedCreateNestedManyWithoutAnnouncementInput;
};
export type AnnouncementUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    noticeCategory?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applyEndAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    listingType?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    externalRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pdfUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    houses?: Prisma.HouseUpdateManyWithoutAnnouncementNestedInput;
};
export type AnnouncementUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    noticeCategory?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applyEndAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    listingType?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    externalRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pdfUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    houses?: Prisma.HouseUncheckedUpdateManyWithoutAnnouncementNestedInput;
};
export type AnnouncementCreateManyInput = {
    id?: string;
    title: string;
    region: string;
    status: string;
    noticeCategory?: string | null;
    postedAt?: Date | string | null;
    applyEndAt?: Date | string | null;
    listingType?: string;
    source: string;
    externalRef?: string | null;
    url: string;
    pdfUrl?: string | null;
    createdAt?: Date | string;
};
export type AnnouncementUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    noticeCategory?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applyEndAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    listingType?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    externalRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pdfUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnnouncementUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    noticeCategory?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applyEndAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    listingType?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    externalRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pdfUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnnouncementCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    noticeCategory?: Prisma.SortOrder;
    postedAt?: Prisma.SortOrder;
    applyEndAt?: Prisma.SortOrder;
    listingType?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    externalRef?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pdfUrl?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AnnouncementMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    noticeCategory?: Prisma.SortOrder;
    postedAt?: Prisma.SortOrder;
    applyEndAt?: Prisma.SortOrder;
    listingType?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    externalRef?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pdfUrl?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AnnouncementMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    noticeCategory?: Prisma.SortOrder;
    postedAt?: Prisma.SortOrder;
    applyEndAt?: Prisma.SortOrder;
    listingType?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    externalRef?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pdfUrl?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AnnouncementScalarRelationFilter = {
    is?: Prisma.AnnouncementWhereInput;
    isNot?: Prisma.AnnouncementWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type AnnouncementCreateNestedOneWithoutHousesInput = {
    create?: Prisma.XOR<Prisma.AnnouncementCreateWithoutHousesInput, Prisma.AnnouncementUncheckedCreateWithoutHousesInput>;
    connectOrCreate?: Prisma.AnnouncementCreateOrConnectWithoutHousesInput;
    connect?: Prisma.AnnouncementWhereUniqueInput;
};
export type AnnouncementUpdateOneRequiredWithoutHousesNestedInput = {
    create?: Prisma.XOR<Prisma.AnnouncementCreateWithoutHousesInput, Prisma.AnnouncementUncheckedCreateWithoutHousesInput>;
    connectOrCreate?: Prisma.AnnouncementCreateOrConnectWithoutHousesInput;
    upsert?: Prisma.AnnouncementUpsertWithoutHousesInput;
    connect?: Prisma.AnnouncementWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AnnouncementUpdateToOneWithWhereWithoutHousesInput, Prisma.AnnouncementUpdateWithoutHousesInput>, Prisma.AnnouncementUncheckedUpdateWithoutHousesInput>;
};
export type AnnouncementCreateWithoutHousesInput = {
    id?: string;
    title: string;
    region: string;
    status: string;
    noticeCategory?: string | null;
    postedAt?: Date | string | null;
    applyEndAt?: Date | string | null;
    listingType?: string;
    source: string;
    externalRef?: string | null;
    url: string;
    pdfUrl?: string | null;
    createdAt?: Date | string;
};
export type AnnouncementUncheckedCreateWithoutHousesInput = {
    id?: string;
    title: string;
    region: string;
    status: string;
    noticeCategory?: string | null;
    postedAt?: Date | string | null;
    applyEndAt?: Date | string | null;
    listingType?: string;
    source: string;
    externalRef?: string | null;
    url: string;
    pdfUrl?: string | null;
    createdAt?: Date | string;
};
export type AnnouncementCreateOrConnectWithoutHousesInput = {
    where: Prisma.AnnouncementWhereUniqueInput;
    create: Prisma.XOR<Prisma.AnnouncementCreateWithoutHousesInput, Prisma.AnnouncementUncheckedCreateWithoutHousesInput>;
};
export type AnnouncementUpsertWithoutHousesInput = {
    update: Prisma.XOR<Prisma.AnnouncementUpdateWithoutHousesInput, Prisma.AnnouncementUncheckedUpdateWithoutHousesInput>;
    create: Prisma.XOR<Prisma.AnnouncementCreateWithoutHousesInput, Prisma.AnnouncementUncheckedCreateWithoutHousesInput>;
    where?: Prisma.AnnouncementWhereInput;
};
export type AnnouncementUpdateToOneWithWhereWithoutHousesInput = {
    where?: Prisma.AnnouncementWhereInput;
    data: Prisma.XOR<Prisma.AnnouncementUpdateWithoutHousesInput, Prisma.AnnouncementUncheckedUpdateWithoutHousesInput>;
};
export type AnnouncementUpdateWithoutHousesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    noticeCategory?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applyEndAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    listingType?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    externalRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pdfUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnnouncementUncheckedUpdateWithoutHousesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    noticeCategory?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applyEndAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    listingType?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    externalRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pdfUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnnouncementCountOutputType = {
    houses: number;
};
export type AnnouncementCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    houses?: boolean | AnnouncementCountOutputTypeCountHousesArgs;
};
export type AnnouncementCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementCountOutputTypeSelect<ExtArgs> | null;
};
export type AnnouncementCountOutputTypeCountHousesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.HouseWhereInput;
};
export type AnnouncementSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    region?: boolean;
    status?: boolean;
    noticeCategory?: boolean;
    postedAt?: boolean;
    applyEndAt?: boolean;
    listingType?: boolean;
    source?: boolean;
    externalRef?: boolean;
    url?: boolean;
    pdfUrl?: boolean;
    createdAt?: boolean;
    houses?: boolean | Prisma.Announcement$housesArgs<ExtArgs>;
    _count?: boolean | Prisma.AnnouncementCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["announcement"]>;
export type AnnouncementSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    region?: boolean;
    status?: boolean;
    noticeCategory?: boolean;
    postedAt?: boolean;
    applyEndAt?: boolean;
    listingType?: boolean;
    source?: boolean;
    externalRef?: boolean;
    url?: boolean;
    pdfUrl?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["announcement"]>;
export type AnnouncementSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    region?: boolean;
    status?: boolean;
    noticeCategory?: boolean;
    postedAt?: boolean;
    applyEndAt?: boolean;
    listingType?: boolean;
    source?: boolean;
    externalRef?: boolean;
    url?: boolean;
    pdfUrl?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["announcement"]>;
export type AnnouncementSelectScalar = {
    id?: boolean;
    title?: boolean;
    region?: boolean;
    status?: boolean;
    noticeCategory?: boolean;
    postedAt?: boolean;
    applyEndAt?: boolean;
    listingType?: boolean;
    source?: boolean;
    externalRef?: boolean;
    url?: boolean;
    pdfUrl?: boolean;
    createdAt?: boolean;
};
export type AnnouncementOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "title" | "region" | "status" | "noticeCategory" | "postedAt" | "applyEndAt" | "listingType" | "source" | "externalRef" | "url" | "pdfUrl" | "createdAt", ExtArgs["result"]["announcement"]>;
export type AnnouncementInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    houses?: boolean | Prisma.Announcement$housesArgs<ExtArgs>;
    _count?: boolean | Prisma.AnnouncementCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AnnouncementIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type AnnouncementIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $AnnouncementPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Announcement";
    objects: {
        houses: Prisma.$HousePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        title: string;
        region: string;
        status: string;
        noticeCategory: string | null;
        postedAt: Date | null;
        applyEndAt: Date | null;
        listingType: string;
        source: string;
        externalRef: string | null;
        url: string;
        pdfUrl: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["announcement"]>;
    composites: {};
};
export type AnnouncementGetPayload<S extends boolean | null | undefined | AnnouncementDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload, S>;
export type AnnouncementCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AnnouncementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AnnouncementCountAggregateInputType | true;
};
export interface AnnouncementDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Announcement'];
        meta: {
            name: 'Announcement';
        };
    };
    findUnique<T extends AnnouncementFindUniqueArgs>(args: Prisma.SelectSubset<T, AnnouncementFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AnnouncementClient<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AnnouncementFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AnnouncementFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnnouncementClient<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AnnouncementFindFirstArgs>(args?: Prisma.SelectSubset<T, AnnouncementFindFirstArgs<ExtArgs>>): Prisma.Prisma__AnnouncementClient<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AnnouncementFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AnnouncementFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnnouncementClient<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AnnouncementFindManyArgs>(args?: Prisma.SelectSubset<T, AnnouncementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AnnouncementCreateArgs>(args: Prisma.SelectSubset<T, AnnouncementCreateArgs<ExtArgs>>): Prisma.Prisma__AnnouncementClient<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AnnouncementCreateManyArgs>(args?: Prisma.SelectSubset<T, AnnouncementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AnnouncementCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AnnouncementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AnnouncementDeleteArgs>(args: Prisma.SelectSubset<T, AnnouncementDeleteArgs<ExtArgs>>): Prisma.Prisma__AnnouncementClient<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AnnouncementUpdateArgs>(args: Prisma.SelectSubset<T, AnnouncementUpdateArgs<ExtArgs>>): Prisma.Prisma__AnnouncementClient<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AnnouncementDeleteManyArgs>(args?: Prisma.SelectSubset<T, AnnouncementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AnnouncementUpdateManyArgs>(args: Prisma.SelectSubset<T, AnnouncementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AnnouncementUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AnnouncementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AnnouncementUpsertArgs>(args: Prisma.SelectSubset<T, AnnouncementUpsertArgs<ExtArgs>>): Prisma.Prisma__AnnouncementClient<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AnnouncementCountArgs>(args?: Prisma.Subset<T, AnnouncementCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AnnouncementCountAggregateOutputType> : number>;
    aggregate<T extends AnnouncementAggregateArgs>(args: Prisma.Subset<T, AnnouncementAggregateArgs>): Prisma.PrismaPromise<GetAnnouncementAggregateType<T>>;
    groupBy<T extends AnnouncementGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AnnouncementGroupByArgs['orderBy'];
    } : {
        orderBy?: AnnouncementGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AnnouncementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnnouncementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AnnouncementFieldRefs;
}
export interface Prisma__AnnouncementClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    houses<T extends Prisma.Announcement$housesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Announcement$housesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AnnouncementFieldRefs {
    readonly id: Prisma.FieldRef<"Announcement", 'String'>;
    readonly title: Prisma.FieldRef<"Announcement", 'String'>;
    readonly region: Prisma.FieldRef<"Announcement", 'String'>;
    readonly status: Prisma.FieldRef<"Announcement", 'String'>;
    readonly noticeCategory: Prisma.FieldRef<"Announcement", 'String'>;
    readonly postedAt: Prisma.FieldRef<"Announcement", 'DateTime'>;
    readonly applyEndAt: Prisma.FieldRef<"Announcement", 'DateTime'>;
    readonly listingType: Prisma.FieldRef<"Announcement", 'String'>;
    readonly source: Prisma.FieldRef<"Announcement", 'String'>;
    readonly externalRef: Prisma.FieldRef<"Announcement", 'String'>;
    readonly url: Prisma.FieldRef<"Announcement", 'String'>;
    readonly pdfUrl: Prisma.FieldRef<"Announcement", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Announcement", 'DateTime'>;
}
export type AnnouncementFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
    where: Prisma.AnnouncementWhereUniqueInput;
};
export type AnnouncementFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
    where: Prisma.AnnouncementWhereUniqueInput;
};
export type AnnouncementFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
    where?: Prisma.AnnouncementWhereInput;
    orderBy?: Prisma.AnnouncementOrderByWithRelationInput | Prisma.AnnouncementOrderByWithRelationInput[];
    cursor?: Prisma.AnnouncementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AnnouncementScalarFieldEnum | Prisma.AnnouncementScalarFieldEnum[];
};
export type AnnouncementFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
    where?: Prisma.AnnouncementWhereInput;
    orderBy?: Prisma.AnnouncementOrderByWithRelationInput | Prisma.AnnouncementOrderByWithRelationInput[];
    cursor?: Prisma.AnnouncementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AnnouncementScalarFieldEnum | Prisma.AnnouncementScalarFieldEnum[];
};
export type AnnouncementFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
    where?: Prisma.AnnouncementWhereInput;
    orderBy?: Prisma.AnnouncementOrderByWithRelationInput | Prisma.AnnouncementOrderByWithRelationInput[];
    cursor?: Prisma.AnnouncementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AnnouncementScalarFieldEnum | Prisma.AnnouncementScalarFieldEnum[];
};
export type AnnouncementCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AnnouncementCreateInput, Prisma.AnnouncementUncheckedCreateInput>;
};
export type AnnouncementCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AnnouncementCreateManyInput | Prisma.AnnouncementCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AnnouncementCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    data: Prisma.AnnouncementCreateManyInput | Prisma.AnnouncementCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AnnouncementUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AnnouncementUpdateInput, Prisma.AnnouncementUncheckedUpdateInput>;
    where: Prisma.AnnouncementWhereUniqueInput;
};
export type AnnouncementUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AnnouncementUpdateManyMutationInput, Prisma.AnnouncementUncheckedUpdateManyInput>;
    where?: Prisma.AnnouncementWhereInput;
    limit?: number;
};
export type AnnouncementUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AnnouncementUpdateManyMutationInput, Prisma.AnnouncementUncheckedUpdateManyInput>;
    where?: Prisma.AnnouncementWhereInput;
    limit?: number;
};
export type AnnouncementUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
    where: Prisma.AnnouncementWhereUniqueInput;
    create: Prisma.XOR<Prisma.AnnouncementCreateInput, Prisma.AnnouncementUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AnnouncementUpdateInput, Prisma.AnnouncementUncheckedUpdateInput>;
};
export type AnnouncementDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
    where: Prisma.AnnouncementWhereUniqueInput;
};
export type AnnouncementDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnnouncementWhereInput;
    limit?: number;
};
export type Announcement$housesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelect<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    include?: Prisma.HouseInclude<ExtArgs> | null;
    where?: Prisma.HouseWhereInput;
    orderBy?: Prisma.HouseOrderByWithRelationInput | Prisma.HouseOrderByWithRelationInput[];
    cursor?: Prisma.HouseWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.HouseScalarFieldEnum | Prisma.HouseScalarFieldEnum[];
};
export type AnnouncementDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AnnouncementSelect<ExtArgs> | null;
    omit?: Prisma.AnnouncementOmit<ExtArgs> | null;
    include?: Prisma.AnnouncementInclude<ExtArgs> | null;
};
