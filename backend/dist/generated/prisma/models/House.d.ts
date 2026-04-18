import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type HouseModel = runtime.Types.Result.DefaultSelection<Prisma.$HousePayload>;
export type AggregateHouse = {
    _count: HouseCountAggregateOutputType | null;
    _avg: HouseAvgAggregateOutputType | null;
    _sum: HouseSumAggregateOutputType | null;
    _min: HouseMinAggregateOutputType | null;
    _max: HouseMaxAggregateOutputType | null;
};
export type HouseAvgAggregateOutputType = {
    rooms: number | null;
    area: number | null;
    price: number | null;
    lat: number | null;
    lng: number | null;
};
export type HouseSumAggregateOutputType = {
    rooms: number | null;
    area: number | null;
    price: number | null;
    lat: number | null;
    lng: number | null;
};
export type HouseMinAggregateOutputType = {
    id: string | null;
    announcementId: string | null;
    region: string | null;
    rooms: number | null;
    area: number | null;
    price: number | null;
    lat: number | null;
    lng: number | null;
};
export type HouseMaxAggregateOutputType = {
    id: string | null;
    announcementId: string | null;
    region: string | null;
    rooms: number | null;
    area: number | null;
    price: number | null;
    lat: number | null;
    lng: number | null;
};
export type HouseCountAggregateOutputType = {
    id: number;
    announcementId: number;
    region: number;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
    _all: number;
};
export type HouseAvgAggregateInputType = {
    rooms?: true;
    area?: true;
    price?: true;
    lat?: true;
    lng?: true;
};
export type HouseSumAggregateInputType = {
    rooms?: true;
    area?: true;
    price?: true;
    lat?: true;
    lng?: true;
};
export type HouseMinAggregateInputType = {
    id?: true;
    announcementId?: true;
    region?: true;
    rooms?: true;
    area?: true;
    price?: true;
    lat?: true;
    lng?: true;
};
export type HouseMaxAggregateInputType = {
    id?: true;
    announcementId?: true;
    region?: true;
    rooms?: true;
    area?: true;
    price?: true;
    lat?: true;
    lng?: true;
};
export type HouseCountAggregateInputType = {
    id?: true;
    announcementId?: true;
    region?: true;
    rooms?: true;
    area?: true;
    price?: true;
    lat?: true;
    lng?: true;
    _all?: true;
};
export type HouseAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.HouseWhereInput;
    orderBy?: Prisma.HouseOrderByWithRelationInput | Prisma.HouseOrderByWithRelationInput[];
    cursor?: Prisma.HouseWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | HouseCountAggregateInputType;
    _avg?: HouseAvgAggregateInputType;
    _sum?: HouseSumAggregateInputType;
    _min?: HouseMinAggregateInputType;
    _max?: HouseMaxAggregateInputType;
};
export type GetHouseAggregateType<T extends HouseAggregateArgs> = {
    [P in keyof T & keyof AggregateHouse]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateHouse[P]> : Prisma.GetScalarType<T[P], AggregateHouse[P]>;
};
export type HouseGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.HouseWhereInput;
    orderBy?: Prisma.HouseOrderByWithAggregationInput | Prisma.HouseOrderByWithAggregationInput[];
    by: Prisma.HouseScalarFieldEnum[] | Prisma.HouseScalarFieldEnum;
    having?: Prisma.HouseScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: HouseCountAggregateInputType | true;
    _avg?: HouseAvgAggregateInputType;
    _sum?: HouseSumAggregateInputType;
    _min?: HouseMinAggregateInputType;
    _max?: HouseMaxAggregateInputType;
};
export type HouseGroupByOutputType = {
    id: string;
    announcementId: string;
    region: string;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
    _count: HouseCountAggregateOutputType | null;
    _avg: HouseAvgAggregateOutputType | null;
    _sum: HouseSumAggregateOutputType | null;
    _min: HouseMinAggregateOutputType | null;
    _max: HouseMaxAggregateOutputType | null;
};
export type GetHouseGroupByPayload<T extends HouseGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<HouseGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof HouseGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], HouseGroupByOutputType[P]> : Prisma.GetScalarType<T[P], HouseGroupByOutputType[P]>;
}>>;
export type HouseWhereInput = {
    AND?: Prisma.HouseWhereInput | Prisma.HouseWhereInput[];
    OR?: Prisma.HouseWhereInput[];
    NOT?: Prisma.HouseWhereInput | Prisma.HouseWhereInput[];
    id?: Prisma.StringFilter<"House"> | string;
    announcementId?: Prisma.StringFilter<"House"> | string;
    region?: Prisma.StringFilter<"House"> | string;
    rooms?: Prisma.IntFilter<"House"> | number;
    area?: Prisma.FloatFilter<"House"> | number;
    price?: Prisma.IntFilter<"House"> | number;
    lat?: Prisma.FloatFilter<"House"> | number;
    lng?: Prisma.FloatFilter<"House"> | number;
    announcement?: Prisma.XOR<Prisma.AnnouncementScalarRelationFilter, Prisma.AnnouncementWhereInput>;
};
export type HouseOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    announcementId?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    rooms?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    lat?: Prisma.SortOrder;
    lng?: Prisma.SortOrder;
    announcement?: Prisma.AnnouncementOrderByWithRelationInput;
};
export type HouseWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.HouseWhereInput | Prisma.HouseWhereInput[];
    OR?: Prisma.HouseWhereInput[];
    NOT?: Prisma.HouseWhereInput | Prisma.HouseWhereInput[];
    announcementId?: Prisma.StringFilter<"House"> | string;
    region?: Prisma.StringFilter<"House"> | string;
    rooms?: Prisma.IntFilter<"House"> | number;
    area?: Prisma.FloatFilter<"House"> | number;
    price?: Prisma.IntFilter<"House"> | number;
    lat?: Prisma.FloatFilter<"House"> | number;
    lng?: Prisma.FloatFilter<"House"> | number;
    announcement?: Prisma.XOR<Prisma.AnnouncementScalarRelationFilter, Prisma.AnnouncementWhereInput>;
}, "id">;
export type HouseOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    announcementId?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    rooms?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    lat?: Prisma.SortOrder;
    lng?: Prisma.SortOrder;
    _count?: Prisma.HouseCountOrderByAggregateInput;
    _avg?: Prisma.HouseAvgOrderByAggregateInput;
    _max?: Prisma.HouseMaxOrderByAggregateInput;
    _min?: Prisma.HouseMinOrderByAggregateInput;
    _sum?: Prisma.HouseSumOrderByAggregateInput;
};
export type HouseScalarWhereWithAggregatesInput = {
    AND?: Prisma.HouseScalarWhereWithAggregatesInput | Prisma.HouseScalarWhereWithAggregatesInput[];
    OR?: Prisma.HouseScalarWhereWithAggregatesInput[];
    NOT?: Prisma.HouseScalarWhereWithAggregatesInput | Prisma.HouseScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"House"> | string;
    announcementId?: Prisma.StringWithAggregatesFilter<"House"> | string;
    region?: Prisma.StringWithAggregatesFilter<"House"> | string;
    rooms?: Prisma.IntWithAggregatesFilter<"House"> | number;
    area?: Prisma.FloatWithAggregatesFilter<"House"> | number;
    price?: Prisma.IntWithAggregatesFilter<"House"> | number;
    lat?: Prisma.FloatWithAggregatesFilter<"House"> | number;
    lng?: Prisma.FloatWithAggregatesFilter<"House"> | number;
};
export type HouseCreateInput = {
    id?: string;
    region: string;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
    announcement: Prisma.AnnouncementCreateNestedOneWithoutHousesInput;
};
export type HouseUncheckedCreateInput = {
    id?: string;
    announcementId: string;
    region: string;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
};
export type HouseUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    rooms?: Prisma.IntFieldUpdateOperationsInput | number;
    area?: Prisma.FloatFieldUpdateOperationsInput | number;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    lat?: Prisma.FloatFieldUpdateOperationsInput | number;
    lng?: Prisma.FloatFieldUpdateOperationsInput | number;
    announcement?: Prisma.AnnouncementUpdateOneRequiredWithoutHousesNestedInput;
};
export type HouseUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    announcementId?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    rooms?: Prisma.IntFieldUpdateOperationsInput | number;
    area?: Prisma.FloatFieldUpdateOperationsInput | number;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    lat?: Prisma.FloatFieldUpdateOperationsInput | number;
    lng?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type HouseCreateManyInput = {
    id?: string;
    announcementId: string;
    region: string;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
};
export type HouseUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    rooms?: Prisma.IntFieldUpdateOperationsInput | number;
    area?: Prisma.FloatFieldUpdateOperationsInput | number;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    lat?: Prisma.FloatFieldUpdateOperationsInput | number;
    lng?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type HouseUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    announcementId?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    rooms?: Prisma.IntFieldUpdateOperationsInput | number;
    area?: Prisma.FloatFieldUpdateOperationsInput | number;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    lat?: Prisma.FloatFieldUpdateOperationsInput | number;
    lng?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type HouseListRelationFilter = {
    every?: Prisma.HouseWhereInput;
    some?: Prisma.HouseWhereInput;
    none?: Prisma.HouseWhereInput;
};
export type HouseOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type HouseCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    announcementId?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    rooms?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    lat?: Prisma.SortOrder;
    lng?: Prisma.SortOrder;
};
export type HouseAvgOrderByAggregateInput = {
    rooms?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    lat?: Prisma.SortOrder;
    lng?: Prisma.SortOrder;
};
export type HouseMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    announcementId?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    rooms?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    lat?: Prisma.SortOrder;
    lng?: Prisma.SortOrder;
};
export type HouseMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    announcementId?: Prisma.SortOrder;
    region?: Prisma.SortOrder;
    rooms?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    lat?: Prisma.SortOrder;
    lng?: Prisma.SortOrder;
};
export type HouseSumOrderByAggregateInput = {
    rooms?: Prisma.SortOrder;
    area?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    lat?: Prisma.SortOrder;
    lng?: Prisma.SortOrder;
};
export type HouseCreateNestedManyWithoutAnnouncementInput = {
    create?: Prisma.XOR<Prisma.HouseCreateWithoutAnnouncementInput, Prisma.HouseUncheckedCreateWithoutAnnouncementInput> | Prisma.HouseCreateWithoutAnnouncementInput[] | Prisma.HouseUncheckedCreateWithoutAnnouncementInput[];
    connectOrCreate?: Prisma.HouseCreateOrConnectWithoutAnnouncementInput | Prisma.HouseCreateOrConnectWithoutAnnouncementInput[];
    createMany?: Prisma.HouseCreateManyAnnouncementInputEnvelope;
    connect?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
};
export type HouseUncheckedCreateNestedManyWithoutAnnouncementInput = {
    create?: Prisma.XOR<Prisma.HouseCreateWithoutAnnouncementInput, Prisma.HouseUncheckedCreateWithoutAnnouncementInput> | Prisma.HouseCreateWithoutAnnouncementInput[] | Prisma.HouseUncheckedCreateWithoutAnnouncementInput[];
    connectOrCreate?: Prisma.HouseCreateOrConnectWithoutAnnouncementInput | Prisma.HouseCreateOrConnectWithoutAnnouncementInput[];
    createMany?: Prisma.HouseCreateManyAnnouncementInputEnvelope;
    connect?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
};
export type HouseUpdateManyWithoutAnnouncementNestedInput = {
    create?: Prisma.XOR<Prisma.HouseCreateWithoutAnnouncementInput, Prisma.HouseUncheckedCreateWithoutAnnouncementInput> | Prisma.HouseCreateWithoutAnnouncementInput[] | Prisma.HouseUncheckedCreateWithoutAnnouncementInput[];
    connectOrCreate?: Prisma.HouseCreateOrConnectWithoutAnnouncementInput | Prisma.HouseCreateOrConnectWithoutAnnouncementInput[];
    upsert?: Prisma.HouseUpsertWithWhereUniqueWithoutAnnouncementInput | Prisma.HouseUpsertWithWhereUniqueWithoutAnnouncementInput[];
    createMany?: Prisma.HouseCreateManyAnnouncementInputEnvelope;
    set?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
    disconnect?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
    delete?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
    connect?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
    update?: Prisma.HouseUpdateWithWhereUniqueWithoutAnnouncementInput | Prisma.HouseUpdateWithWhereUniqueWithoutAnnouncementInput[];
    updateMany?: Prisma.HouseUpdateManyWithWhereWithoutAnnouncementInput | Prisma.HouseUpdateManyWithWhereWithoutAnnouncementInput[];
    deleteMany?: Prisma.HouseScalarWhereInput | Prisma.HouseScalarWhereInput[];
};
export type HouseUncheckedUpdateManyWithoutAnnouncementNestedInput = {
    create?: Prisma.XOR<Prisma.HouseCreateWithoutAnnouncementInput, Prisma.HouseUncheckedCreateWithoutAnnouncementInput> | Prisma.HouseCreateWithoutAnnouncementInput[] | Prisma.HouseUncheckedCreateWithoutAnnouncementInput[];
    connectOrCreate?: Prisma.HouseCreateOrConnectWithoutAnnouncementInput | Prisma.HouseCreateOrConnectWithoutAnnouncementInput[];
    upsert?: Prisma.HouseUpsertWithWhereUniqueWithoutAnnouncementInput | Prisma.HouseUpsertWithWhereUniqueWithoutAnnouncementInput[];
    createMany?: Prisma.HouseCreateManyAnnouncementInputEnvelope;
    set?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
    disconnect?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
    delete?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
    connect?: Prisma.HouseWhereUniqueInput | Prisma.HouseWhereUniqueInput[];
    update?: Prisma.HouseUpdateWithWhereUniqueWithoutAnnouncementInput | Prisma.HouseUpdateWithWhereUniqueWithoutAnnouncementInput[];
    updateMany?: Prisma.HouseUpdateManyWithWhereWithoutAnnouncementInput | Prisma.HouseUpdateManyWithWhereWithoutAnnouncementInput[];
    deleteMany?: Prisma.HouseScalarWhereInput | Prisma.HouseScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type HouseCreateWithoutAnnouncementInput = {
    id?: string;
    region: string;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
};
export type HouseUncheckedCreateWithoutAnnouncementInput = {
    id?: string;
    region: string;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
};
export type HouseCreateOrConnectWithoutAnnouncementInput = {
    where: Prisma.HouseWhereUniqueInput;
    create: Prisma.XOR<Prisma.HouseCreateWithoutAnnouncementInput, Prisma.HouseUncheckedCreateWithoutAnnouncementInput>;
};
export type HouseCreateManyAnnouncementInputEnvelope = {
    data: Prisma.HouseCreateManyAnnouncementInput | Prisma.HouseCreateManyAnnouncementInput[];
    skipDuplicates?: boolean;
};
export type HouseUpsertWithWhereUniqueWithoutAnnouncementInput = {
    where: Prisma.HouseWhereUniqueInput;
    update: Prisma.XOR<Prisma.HouseUpdateWithoutAnnouncementInput, Prisma.HouseUncheckedUpdateWithoutAnnouncementInput>;
    create: Prisma.XOR<Prisma.HouseCreateWithoutAnnouncementInput, Prisma.HouseUncheckedCreateWithoutAnnouncementInput>;
};
export type HouseUpdateWithWhereUniqueWithoutAnnouncementInput = {
    where: Prisma.HouseWhereUniqueInput;
    data: Prisma.XOR<Prisma.HouseUpdateWithoutAnnouncementInput, Prisma.HouseUncheckedUpdateWithoutAnnouncementInput>;
};
export type HouseUpdateManyWithWhereWithoutAnnouncementInput = {
    where: Prisma.HouseScalarWhereInput;
    data: Prisma.XOR<Prisma.HouseUpdateManyMutationInput, Prisma.HouseUncheckedUpdateManyWithoutAnnouncementInput>;
};
export type HouseScalarWhereInput = {
    AND?: Prisma.HouseScalarWhereInput | Prisma.HouseScalarWhereInput[];
    OR?: Prisma.HouseScalarWhereInput[];
    NOT?: Prisma.HouseScalarWhereInput | Prisma.HouseScalarWhereInput[];
    id?: Prisma.StringFilter<"House"> | string;
    announcementId?: Prisma.StringFilter<"House"> | string;
    region?: Prisma.StringFilter<"House"> | string;
    rooms?: Prisma.IntFilter<"House"> | number;
    area?: Prisma.FloatFilter<"House"> | number;
    price?: Prisma.IntFilter<"House"> | number;
    lat?: Prisma.FloatFilter<"House"> | number;
    lng?: Prisma.FloatFilter<"House"> | number;
};
export type HouseCreateManyAnnouncementInput = {
    id?: string;
    region: string;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
};
export type HouseUpdateWithoutAnnouncementInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    rooms?: Prisma.IntFieldUpdateOperationsInput | number;
    area?: Prisma.FloatFieldUpdateOperationsInput | number;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    lat?: Prisma.FloatFieldUpdateOperationsInput | number;
    lng?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type HouseUncheckedUpdateWithoutAnnouncementInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    rooms?: Prisma.IntFieldUpdateOperationsInput | number;
    area?: Prisma.FloatFieldUpdateOperationsInput | number;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    lat?: Prisma.FloatFieldUpdateOperationsInput | number;
    lng?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type HouseUncheckedUpdateManyWithoutAnnouncementInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    region?: Prisma.StringFieldUpdateOperationsInput | string;
    rooms?: Prisma.IntFieldUpdateOperationsInput | number;
    area?: Prisma.FloatFieldUpdateOperationsInput | number;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    lat?: Prisma.FloatFieldUpdateOperationsInput | number;
    lng?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type HouseSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    announcementId?: boolean;
    region?: boolean;
    rooms?: boolean;
    area?: boolean;
    price?: boolean;
    lat?: boolean;
    lng?: boolean;
    announcement?: boolean | Prisma.AnnouncementDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["house"]>;
export type HouseSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    announcementId?: boolean;
    region?: boolean;
    rooms?: boolean;
    area?: boolean;
    price?: boolean;
    lat?: boolean;
    lng?: boolean;
    announcement?: boolean | Prisma.AnnouncementDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["house"]>;
export type HouseSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    announcementId?: boolean;
    region?: boolean;
    rooms?: boolean;
    area?: boolean;
    price?: boolean;
    lat?: boolean;
    lng?: boolean;
    announcement?: boolean | Prisma.AnnouncementDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["house"]>;
export type HouseSelectScalar = {
    id?: boolean;
    announcementId?: boolean;
    region?: boolean;
    rooms?: boolean;
    area?: boolean;
    price?: boolean;
    lat?: boolean;
    lng?: boolean;
};
export type HouseOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "announcementId" | "region" | "rooms" | "area" | "price" | "lat" | "lng", ExtArgs["result"]["house"]>;
export type HouseInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    announcement?: boolean | Prisma.AnnouncementDefaultArgs<ExtArgs>;
};
export type HouseIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    announcement?: boolean | Prisma.AnnouncementDefaultArgs<ExtArgs>;
};
export type HouseIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    announcement?: boolean | Prisma.AnnouncementDefaultArgs<ExtArgs>;
};
export type $HousePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "House";
    objects: {
        announcement: Prisma.$AnnouncementPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        announcementId: string;
        region: string;
        rooms: number;
        area: number;
        price: number;
        lat: number;
        lng: number;
    }, ExtArgs["result"]["house"]>;
    composites: {};
};
export type HouseGetPayload<S extends boolean | null | undefined | HouseDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$HousePayload, S>;
export type HouseCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<HouseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: HouseCountAggregateInputType | true;
};
export interface HouseDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['House'];
        meta: {
            name: 'House';
        };
    };
    findUnique<T extends HouseFindUniqueArgs>(args: Prisma.SelectSubset<T, HouseFindUniqueArgs<ExtArgs>>): Prisma.Prisma__HouseClient<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends HouseFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, HouseFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__HouseClient<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends HouseFindFirstArgs>(args?: Prisma.SelectSubset<T, HouseFindFirstArgs<ExtArgs>>): Prisma.Prisma__HouseClient<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends HouseFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, HouseFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__HouseClient<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends HouseFindManyArgs>(args?: Prisma.SelectSubset<T, HouseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends HouseCreateArgs>(args: Prisma.SelectSubset<T, HouseCreateArgs<ExtArgs>>): Prisma.Prisma__HouseClient<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends HouseCreateManyArgs>(args?: Prisma.SelectSubset<T, HouseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends HouseCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, HouseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends HouseDeleteArgs>(args: Prisma.SelectSubset<T, HouseDeleteArgs<ExtArgs>>): Prisma.Prisma__HouseClient<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends HouseUpdateArgs>(args: Prisma.SelectSubset<T, HouseUpdateArgs<ExtArgs>>): Prisma.Prisma__HouseClient<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends HouseDeleteManyArgs>(args?: Prisma.SelectSubset<T, HouseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends HouseUpdateManyArgs>(args: Prisma.SelectSubset<T, HouseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends HouseUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, HouseUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends HouseUpsertArgs>(args: Prisma.SelectSubset<T, HouseUpsertArgs<ExtArgs>>): Prisma.Prisma__HouseClient<runtime.Types.Result.GetResult<Prisma.$HousePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends HouseCountArgs>(args?: Prisma.Subset<T, HouseCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], HouseCountAggregateOutputType> : number>;
    aggregate<T extends HouseAggregateArgs>(args: Prisma.Subset<T, HouseAggregateArgs>): Prisma.PrismaPromise<GetHouseAggregateType<T>>;
    groupBy<T extends HouseGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: HouseGroupByArgs['orderBy'];
    } : {
        orderBy?: HouseGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, HouseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHouseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: HouseFieldRefs;
}
export interface Prisma__HouseClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    announcement<T extends Prisma.AnnouncementDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AnnouncementDefaultArgs<ExtArgs>>): Prisma.Prisma__AnnouncementClient<runtime.Types.Result.GetResult<Prisma.$AnnouncementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface HouseFieldRefs {
    readonly id: Prisma.FieldRef<"House", 'String'>;
    readonly announcementId: Prisma.FieldRef<"House", 'String'>;
    readonly region: Prisma.FieldRef<"House", 'String'>;
    readonly rooms: Prisma.FieldRef<"House", 'Int'>;
    readonly area: Prisma.FieldRef<"House", 'Float'>;
    readonly price: Prisma.FieldRef<"House", 'Int'>;
    readonly lat: Prisma.FieldRef<"House", 'Float'>;
    readonly lng: Prisma.FieldRef<"House", 'Float'>;
}
export type HouseFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelect<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    include?: Prisma.HouseInclude<ExtArgs> | null;
    where: Prisma.HouseWhereUniqueInput;
};
export type HouseFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelect<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    include?: Prisma.HouseInclude<ExtArgs> | null;
    where: Prisma.HouseWhereUniqueInput;
};
export type HouseFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type HouseFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type HouseFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type HouseCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelect<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    include?: Prisma.HouseInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.HouseCreateInput, Prisma.HouseUncheckedCreateInput>;
};
export type HouseCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.HouseCreateManyInput | Prisma.HouseCreateManyInput[];
    skipDuplicates?: boolean;
};
export type HouseCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    data: Prisma.HouseCreateManyInput | Prisma.HouseCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.HouseIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type HouseUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelect<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    include?: Prisma.HouseInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.HouseUpdateInput, Prisma.HouseUncheckedUpdateInput>;
    where: Prisma.HouseWhereUniqueInput;
};
export type HouseUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.HouseUpdateManyMutationInput, Prisma.HouseUncheckedUpdateManyInput>;
    where?: Prisma.HouseWhereInput;
    limit?: number;
};
export type HouseUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.HouseUpdateManyMutationInput, Prisma.HouseUncheckedUpdateManyInput>;
    where?: Prisma.HouseWhereInput;
    limit?: number;
    include?: Prisma.HouseIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type HouseUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelect<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    include?: Prisma.HouseInclude<ExtArgs> | null;
    where: Prisma.HouseWhereUniqueInput;
    create: Prisma.XOR<Prisma.HouseCreateInput, Prisma.HouseUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.HouseUpdateInput, Prisma.HouseUncheckedUpdateInput>;
};
export type HouseDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelect<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    include?: Prisma.HouseInclude<ExtArgs> | null;
    where: Prisma.HouseWhereUniqueInput;
};
export type HouseDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.HouseWhereInput;
    limit?: number;
};
export type HouseDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HouseSelect<ExtArgs> | null;
    omit?: Prisma.HouseOmit<ExtArgs> | null;
    include?: Prisma.HouseInclude<ExtArgs> | null;
};
