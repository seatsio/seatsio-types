declare global {
    var seatsio: Seatsio
}

interface SeatingChartConstructor {
    new(config: ChartRendererConfigOptions): SeatingChart
}

interface EventManagerConstructor {
    new(config: EventManagerConfigOptions): EventManager
}

interface ChartDesignerConstructor {
    new(config: ChartDesignerConfigOptions): ChartDesigner
}

export interface Seatsio {
    SeatingChart: SeatingChartConstructor
    EventManager: EventManagerConstructor
    SeatingChartDesigner: ChartDesignerConstructor
}

export interface Settings3D {
    /**
     * The lighting preset to use for the seating chart.
     * For more information see the {@link https://docs.seats.io/docs/renderer/settings3d/lightpreset/ documentation}.
     * @default 'exteriorDaytime'
     */
    lightPreset?: 'exteriorDaytime' | 'exteriorSunset' | 'exteriorNight' | 'interior'
    /** Overrides the default ground color for the seating chart. 
     * For more information see the {@link https://docs.seats.io/docs/renderer/settings3d/groundcolor/ documentation}.
    */
    groundColor?: string
}

export interface CommonConfigOptions {
    /**
     * The parent {@link https://developer.mozilla.org/en-US/docs/Web/API/Element Element} in which the chart gets rendered.
     * Either pass in `container` or `divId`, but not both.
     */
    container?: Element
    /**
     * The id of the <div> element on your page in which you want seats.io to render the seating chart.
     * Either pass in `divId` or `container`, but not both.
     */
    divId?: string
}

export interface WithEvents {
    event?: string
    events?: string[]
}

export interface WithEvent {
    event: string
}

export interface PlacesPromptParameters {
    selectedPlaces: number,
    minPlaces: number,
    maxPlaces: number,
    objectToSelect: SelectableObject
}

export interface TicketTypePromptParameters {
    ticketTypes: TicketType[],
    objectToSelect: SelectableObject
}

export interface PlacesWithTicketTypesPromptParameters {
    ticketTypes: TicketType[],
    selectedPlacesByTicketType: Dict<number>,
    minPlaces: number,
    maxPlaces: number,
    objectsToSelect: SelectableObject[]
}

type Session = 'continue' | 'manual' | 'none' | 'start'

export interface ChartRendererConfigOptions extends DeprecatedConfigProperties, CommonConfigOptions, ChartRendererCallbacks {
    /**
     * Allows to render a multi-floor seating chart with specific floor selected, instead of the default all-floors view.
     */
    activeFloor?: string
    /**
     * The key of the events for which you want to render the seating chart.
     * Note: Channels functionality is not supported when using an event group with multiple events. Use {@link https://docs.seats.io/docs/api/seasons seasons} for that.
     */
    events?: string[]
    /**
     * This parameter supports the following values:
     * - **normal**: the default setting. Objects are selectable, and zooming and panning are enabled
     * - **static**: objects are not selectable, but zooming and panning is enabled
     * - **print**: objects are not selectable and zooming and panning is disabled
     * - **spotlight**: shows selected objects while dimming all others. Navigation controls are enabled but interaction is disabled.
     * @default normal
     */
    mode?: ChartRendererMode
    /**
     * Allows to toggle on or off some features of the cursor tooltip, displayed when hovering objects when using pointing devices like a mouse, or when tapping on an object on touch devices.
     * @deprecated Use `objectPopover` instead.
     */
    objectTooltip?: ChartRendererObjectTooltip
    /**
     * Allows to toggle on or off some features from the Object Popover, displayed when hovering objects when using pointing devices like a mouse, or when tapping on an object on touch devices.
     */
    objectPopover?: ChartRendererObjectPopover
    /**
     * Seats supports two types of pricing: simple pricing and multi-level pricing. {@link https://docs.seats.io/docs/renderer/config-pricing See documentation}
     */
    pricing?: Pricing
    /**
     * Groups objects into listings that can be configured with a type and selected together.
     */
    listings?: ConfigListing[]
    /**
     * Defines the available listing types, each with an optional icon and label.
     * The reserved name `resale` styles every resale listing that has no explicit `listingType` in `listings`.
     */
    listingTypes?: ListingTypes
    /**
     * Dims out the objects that don't pass every filter. Filtered-out objects stay selectable.
     */
    filters?: Filters
    /**
     * Used to enable or disable the category, price and accessibility filters, as well as configuring certain aspects of them. {@link https://docs.seats.io/docs/renderer/filtercontrols See documentation}
     */
    filterControls?: FilterControls
    /**
     * Formats the price into a custom defined string when showing it to and en user. {@link https://docs.seats.io/docs/renderer/config-priceformatter See documentation}
     */
    priceFormatter?: (price: number) => string
    /**
     * When true, overlays the price or price range of a section on top of it when the chart is zoomed out.
     */
    showSectionPricingOverlay?: boolean
    /**
     * The public workspace key for the workspace in which the chart was created. You can find it on your {@link https://app.seats.io/workspace-settings workspace settings} page.
     * */
    workspaceKey: string
    /**
     * The key of the event (or the season) for which you want to render the seating chart.
     */
    event?: string

    /** Custom data to be passed to certain callbacks. {@link https://docs.seats.io/docs/renderer/config-extraconfig/ See documentation} for information. */
    extraConfig?: ExtraConfig
    /**
     * Render the chart with the specified objects selected (if they are still free). {@link https://docs.seats.io/docs/renderer/config-selectedobjects See documentation}
     */
    selectedObjects?: (string | SelectedAmount)[]
    /**
     * Render the chart with the specified objects selectable. {@link https://docs.seats.io/docs/renderer/selectableobjects See documentation}
     */
    selectableObjects?: (string | SelectableAmount)[]
    /**
     * Selection validators run every time a seat is selected or deselected. They check whether there are no orphan seats, and/or whether all selected seats are consecutive (meaning: next to each other and in the same category). {@link https://docs.seats.io/docs/renderer/config-selectionvalidators See documentation}
     */
    selectionValidators?: SelectionValidator[]
    /**
     * Restrict the number of objects a user is allowed to select. This can be configured based on total number of tickets, ticket types, categories or a combination of both. {@link https://docs.seats.io/docs/renderer/config-maxselectedobjects See documentation} for detailed information.
     */
    maxSelectedObjects?: SelectionLimiter
    /**
     * Activates one-click selection mode. {@link https://docs.seats.io/docs/renderer/config-numberofplacestoselect See documentation}
     */
    numberOfPlacesToSelect?: number
    /**
     * Activates one-click selection of an exact number of places, or lets the ticket buyer choose their party size. {@link https://docs.seats.io/docs/renderer/config-partysize See documentation}
     */
    partySize?: PartySize
    /**
     * Ticket buyers can choose their places from a list instead of the map. {@link https://docs.seats.io/docs/renderer/config-stepthrough See documentation}
     */
    stepThrough?: StepThrough
    /**
     * If true, users will get a button on the top left hand side they can use to switch between different selection modes: seat selection, rectangle selection or lasso selection. {@link https://docs.seats.io/docs/renderer/config-multiselectenabled See documentation}
     * @default false
     */
    multiSelectEnabled?: boolean
    /**
     * If your chart div is enclosed within a <form>element, you can use this configuration option to automatically add the selected seat IDs to the form data. This is one of the ways you can pass the selected seats to your server, so that you can book them later on through the Seats API.
     * {@link https://docs.seats.io/docs/renderer/config-selectedobjectsinputname See documentation}
     */
    selectedObjectsInputName?: string
    /**
     * If set to `false`, objects that don't have pricing information will be rendered as not selectable (i.e. greyed out).
     * @default true
     */
    objectWithoutPricingSelectable?: boolean
    /**
     * If set to `false`, objects that don't have a category will be rendered as not selectable (i.e. greyed out).
     * @default true.
     */
    objectWithoutCategorySelectable?: boolean
    /**
     * A function whose result will be displayed as extra information on the cursor tooltip. {@link https://docs.seats.io/docs/renderer/config-tooltipinfo See documentation}
     * @deprecated Use `popoverInfo` instead.
     */
    tooltipInfo?: (object: SelectableObject) => string
    /**
     * A function whose result will be displayed as extra information on the object popover. {@link https://docs.seats.io/docs/renderer/config-popoverInfo See documentation}
     */
    popoverInfo?: (object: SelectableObject) => string
    /**
     * On mobile, when displaying a chart with sections, a tooltip is shown at the bottom of the screen with the section name and pricing.
     * You can hide this tooltip on mobile by passing `showActiveSectionTooltipOnMobile: false`.
     * @default true
     */
    showActiveSectionTooltipOnMobile?: boolean
    /**
     * On mobile, a view from seat thumbnail is displayed on the top left of the screen. Tapping this image will expand the thumbnail. You can hide this thumbnail on mobile by passing `showViewFromYourSeatOnMobile: false`.
     * @default true
     * @deprecated Does not have any effect.
     */
    showViewFromYourSeatOnMobile?: boolean
    /**
     * On desktop, a view from seat is displayed inside the tooltip when hovering a seat. You can hide this picture on desktop by passing `showViewFromYourSeatOnDesktop: false`.
     * @default true
     * @deprecated Does not have any effect.
     */
    showViewFromYourSeatOnDesktop?: boolean
    /**
     * Used to enable or disable the category filter GUI, as well as configuring certain aspects of it. {@link https://docs.seats.io/docs/renderer/categoryfilter See documentation}
     * @deprecated Use `filterControls.category` instead.
     */
    categoryFilter?: CategoryFilter
    /**
     * Makes the specified categories available from selection, while making all others unavailable from selection. The array can be a list of category keys or labels.
     */
    availableCategories?: CategoryKey[]
    /**
     * Makes the specified categories unavailable from selection. The array can be a list of category keys or labels.
     */
    unavailableCategories?: CategoryKey[]
    /**
     * Leaves the specified categories normally visible, while making all others dimmed out. The array can be a list of category keys or labels.
     * @deprecated Use `filters.categories` instead.
     */
    filteredCategories?: CategoryKey[]
    objectColor?: (object: SelectableObject, defaultColor: string, extraConfig: ExtraConfig) => string
    objectLabel?: (object: SelectableObject, defaultLabel: string, extraConfig: ExtraConfig) => string
    /**
     * @param object
     * @param defaultIcon
     * @param extraConfig
     * @returns A string with the name of a FontAwesome v4.7.0 icon. {@link https://fontawesome.com/v4.7.0/icons/ See the full list of available icons}.
     * For more details, {@link https://docs.seats.io/docs/renderer/config-objecticon see the documentation}.
     */
    objectIcon?: (object: SelectableObject, defaultIcon: string | null, extraConfig?: ExtraConfig) => string
    sectionColor?: (section: Section, defaultColor: string, extraConfig: ExtraConfig) => string
    /**
     * This setting allows you specify when section contents (rows of seats, tables, etc) should be shown. Only available on charts with sections. {@link https://docs.seats.io/docs/renderer/config-showsectioncontents See documentation}
     * @default 'always'
     */
    showSectionContents?: 'always' | 'auto' | 'onlyAfterZoom'
    /**
     * A function that should return true if an object is visible, and false otherwise. When an object is invisible, it can't be selected or interacted with. {@link https://docs.seats.io/docs/renderer/config-isobjectvisible See documentation}
     */
    isObjectVisible?: (object: SelectableObject, extraConfig: ExtraConfig) => boolean
    /**
     * Set to true to show seat labels in your chart.
     * @deault false
     */
    showSeatLabels?: boolean
    /**
     * Start a session to temporarily hold objects upon selection. {@link https://docs.seats.io/docs/renderer/config-session See documentation} for more details.
     * @default 'none'
     */
    session?: Session
    /**
     * Hold tokens allows the chart renderer to re-select already selected seats after a page refresh. {@link https://docs.seats.io/docs/renderer/config-holdtoken See documentation} for more details.
     */
    holdToken?: string
    /**
     * The name of the hidden input field that contains the hold token. Only makes sense when a session is active. {@link https://docs.seats.io/docs/renderer/config-holdtokeninputname See documentation}
     */
    holdTokenInputName?: string
    holdOnSelectForGAs?: boolean
    /**
     * When zoomed in on a chart with sections, a minimap is shown so ticket buyers have a better sense which seats they're looking at. Set to false to hide it.
     * @default true
     */
    showMinimap?: boolean
    /**
     * Whether to show the full screen button or not. For accounts created prior to September 11th 2019, please see the {@link https://docs.seats.io/docs/renderer/config-showfullscreenbutton documentation}.
     * @default true
     */
    showFullScreenButton?: boolean
    /**
     * Whether to show the accessibility filter. See the {@link https://docs.seats.io/docs/renderer/config-showAccessibilityFilter documentation} for more information.
     * @default true
     * @deprecated Use `filterControls.accessibility` instead.
     */
    showAccessibilityFilter?: boolean
    /**
     * If true, a legend with the category names and colors is rendered at the top of the chart.
     * @default false
     */
    showLegend?: boolean
    legend?: Legend
    /**
     * Set to false to hide the zoom out button on mobile devices.
     * @default true
     */
    showZoomOutButtonOnMobile?: boolean
    /**
     * Specifies the type of input device to optimize the user interface for. See the {@link https://docs.seats.io/docs/renderer/inputdevice documentation} for more information.
     */
    inputDevice?: 'cursor' | 'touch' | 'auto'
    /**
     * This parameter allows you to override the default seats.io spinner that is shown while the floor plan is being loaded. The value can contain (valid) html.
     */
    loading?: string
    /**
     * Sets the color scheme for the user interface. The colors of certain floor plan elements, such as zoomed-in sections, will also be adjusted accordingly.
     */
    colorScheme?: 'light' | 'dark'
    /**
     * Replaces certain colors of the current color scheme. {@link https://docs.seats.io/docs/renderer/colors See documentation}
     */
    colors?: {
        colorSelected?: string
        cursorTooltipBackgroundColor?: string
        colorTitle?: string
        availableObjectColor?: string
        selectedObjectColor?: string
        errorColor?: string
    }
    /**
     * Sets the preset of styles to use for the seating chart user interface. {@link https://docs.seats.io/docs/renderer/stylepreset See documentation}
     * @deprecated Does not have any effect.
     */
    stylePreset?: 'balance' | 'bubblegum' | 'flathead' | 'bezels' | 'leaf'
    /**
     * Sets the intention for certain style properties, allowing to override the current style preset. {@link https://docs.seats.io/docs/renderer/style See documentation}
     */
    style?: StyleOverride
    /**
     * Determines how the chart will fit within its parent container. See the {@link https://docs.seats.io/docs/renderer/config-fitto documentation} for more information on this setting.
     */
    fitTo?: 'widthAndHeight' | 'width'
    /**
     * This setting should only be used for accounts created before May 15th 2019. See the {@link https://docs.seats.io/docs/renderer/config-unifiedobjectpropertiesincallbacks documentation} for more details.
     * @remarks For accounts created after May 15th 2019, this property is set to true by default. You cannot set it to false.
     */
    unifiedObjectPropertiesInCallbacks?: boolean
    /**
     * Sets the language for built-in texts in seats.io. For more details see {@link https://support.seats.io/en/articles/2074430-translating-embedded-floor-plans-i18n Translating embedded floor plans (I18N)}.
     * @default 'en'
     */
    language?: Language
    /**
     * Allows overriding build-in strings with your own translations. For more information, see {@link http://support.seats.io/integrating-seats-io/multi-language-i18n-support this page}.
     */
    messages?: ChartRendererStrings
    /**
     * The keys of the channels you wish to make selectable. Objects that have no channel assigned, or that have a channel assigned whose key is not in this list, will not be selectable. However, by passing in NO_CHANNEL as channel key, objects without channel become selectable.
     * You cannot supply an empty array: the channels array needs to be either undefined, or an array of at least one element.
     */
    channels?: string[]

    /**
     * Called when the chart needs to prompt how many places to select. {@link https://docs.seats.io/docs/renderer/prompts-api/onPlacesPrompt See documentation}
     */
    onPlacesPrompt?: (parameters: PlacesPromptParameters, confirmSelection: (places: number) => void) => void
    /**
     * Called when the chart needs to prompt which ticket type to select. {@link https://docs.seats.io/docs/renderer/prompts-api/onTicketTypePrompt See documentation}
     */
    onTicketTypePrompt?: (parameters: TicketTypePromptParameters, confirmSelection: (ticketType: string) => void) => void
    /**
     * Called when the chart needs to prompt how many places to select for each ticket type. {@link https://docs.seats.io/docs/renderer/prompts-api/onPlacesWithTicketTypesPrompt See documentation}
     */
    onPlacesWithTicketTypesPrompt?: (parameters: PlacesWithTicketTypesPromptParameters, confirmSelection: (placesPerTicketType: Dict<number> | string[]) => void) => void
    /**
     * For charts with sections, enabling this setting will hide sections where all bookable objects are set as not for sale. By extension, this will also hide entire floors if every object on it is set as not for sale. {@link https://docs.seats.io/docs/renderer/config-hidesectionsnotforsale/ See documentation}
     */
    hideSectionsNotForSale?: boolean
    /**
     * The ticket buyer ID.
     * Must be a valid UUID if provided.
     */
    ticketBuyerId?: string
     /**
     * Determines which rendering engine is used by default.
     * - `'auto'`: Renders 3D if enabled for the chart, otherwise 2D.
     * - `'2d'`: Renders the seating chart in 2D, regardless of whether it's been made ready for 3D.
     * @default 'auto'
     */
     defaultRenderingEngine?: 'auto' | '2d'
     settings3d?: Settings3D
}

export type ExtractedEventManagerProps = Pick<ChartRendererConfigOptions,
    | 'colors'
    | 'colorScheme'
    | 'extraConfig'
    | 'fitTo'
    | 'objectColor'
    | 'showFullScreenButton'
    | 'style'
    | 'stylePreset'
    | 'popoverInfo'
    // Deprecated
    | 'tooltipInfo'
    | 'themePreset'
    | 'themeColors'
>


export interface BaseEventManagerConfigOptions extends CommonConfigOptions, ExtractedEventManagerProps, EventManagerCallbacks {
    mode: EventManagerMode
    /**
     * The secret key of a workspace.
     * WARNING: Never expose this key on a public web page. It should only be used behind a login wall.
     */
    secretKey: string
    /**
     * Supported languages:
     * - `'nl'` - Dutch
     * - `'en'` - English
     * - `'de'` – German
     * - `'pt'` – Portuguese
     * - `'es'` – Spanish
     * - `'fr'` – French'
     *
     * @default `'en'`
     */
    language?: 'de' | 'en' | 'es' | 'fr' | 'nl' | 'pt'
    /**
     * Allows to toggle on or off some features of the cursor tooltip, displayed when hovering objects when using pointing devices like a mouse, or when tapping on an object on touch devices.
     */
    messages?: EventAndChartManagerStrings
    selectedObjects?: (string | SelectedAmount)[]
    extraConfig?: ExtraConfig
    objectTooltip?: {
        /**
         * Show the orderId in the tooltip if present.
         * @default true
         */
        showOrderId?: boolean
        /**
         * Show the technical label, if one of the label components was overridden via the Displayed Label field in Designer.
         * @default false
         */
        showTechnicalLabel?: boolean
    },
    objectPopover?: {
        /**
         * Show the orderId in the popover if present.
         * @default true
         */
        showOrderId?: boolean
        /**
         * Show the technical label, if one of the label components was overridden via the Displayed Label field in Designer.
         * @default false
         */
        showTechnicalLabel?: boolean
        /**
         * Show the entrance of the object, if it has one.
         * @default false
         */
        showEntrance?: boolean
    }
    viewSettings?: {
        /**
         * @default false
         */
        showSeatLabels?: boolean
        /**
         * @default false
         */
        showRowLabels?: boolean
        /**
         * Use channel colors (true) or category colors (false). Only available in select and static modes
         * @default false
         */
        useChannelColors?: boolean
        /**
         * Show the popover when hovering over an object. Has no effect on touch devices.
         * @default true
         */
        showPopoverOnHover?: boolean
    }
}

export interface EventManagerManageObjectStatusesModeConfigOptions extends BaseEventManagerConfigOptions, WithEvents {
    mode: 'manageObjectStatuses'
    session?: Session
}

export interface EventManagerManageChannelsModeConfigOptions extends BaseEventManagerConfigOptions, WithEvent {
    mode: 'manageChannels'
    manageChannelsList?: boolean
    unavailableObjectsSelectable?: boolean
}

export interface EventManagerManageCategoriesModeConfigOptions extends BaseEventManagerConfigOptions, WithEvent {
    mode: 'manageCategories'
    unavailableObjectsSelectable?: boolean
}

export interface EventManagerFilterSectionsModeConfigOptions extends BaseEventManagerConfigOptions, WithEvent {
    mode: 'filterSections'
    onFilteredSectionChange: (sectionLabels: string[]) => {}
}

export interface EventManagerSelectModeConfigOptions extends BaseEventManagerConfigOptions, WithEvents {
    mode: 'select'
    maxSelectedObjects?: SelectionLimiter
    numberOfPlacesToSelect?: number
    partySize?: number
    isObjectSelectable?: (object: SelectableObject) => boolean
    selectionBy?: 'places' | 'objects'
    ticketTypes?: TicketTypeJsonWithoutPrice[]
    tooltipContents?: (object: object) => string
    unavailableObjectsSelectable?: boolean
    selectableObjects?: string[]
    /**
     * @param object
     * @param defaultIcon
     * @param extraConfig
     * @returns A string with the name of a FontAwesome v4.7.0 icon. {@link https://fontawesome.com/v4.7.0/icons/ See the full list of available icons}.
     * For more details, {@link https://docs.seats.io/docs/event-manager/modes/select#objecticon see the documentation}.
     */
    objectIcon?: (object: SelectableObject, defaultIcon: string | null, extraConfig?: ExtraConfig) => string
    objectTooltip?: {
        showOrderId?: boolean
        showTechnicalLabel?: boolean
        showLabel?: boolean
        showCategory?: boolean
        showChannel?: boolean
        showActionHint?: boolean
    },
    objectPopover?: {
        showOrderId?: boolean
        showTechnicalLabel?: boolean
        showLabel?: boolean
        showCategory?: boolean
        showChannel?: boolean
        showEntrance?: boolean
    }
}

export interface BaseEventManagerOrderModeConfigOptions extends BaseEventManagerConfigOptions, WithEvents, Pick<ChartRendererConfigOptions, 'objectIcon'> {
    pricing?: Pricing
    priceFormatter?: (price: number) => string
    selectionValidators?: SelectionValidator[]
    maxSelectedObjects?: SelectionLimiter
    objectWithoutPricingSelectable?: boolean
    /**
     * @deprecated Use `filterControls.category` instead.
     */
    categoryFilter?: CategoryFilter
    filterControls?: Pick<FilterControls, 'category'>
    availableCategories?: CategoryKey[]
    unavailableCategories?: CategoryKey[]
    /**
     * @deprecated Use `filters.categories` instead.
     */
    filteredCategories?: CategoryKey[]
    filters?: Filters
    session?: Session
    holdToken?: string
    showLegend?: boolean
    legend?: Legend
    channels?: string[]

    // callbacks
    onFilteredCategoriesChanged?: (categories: Category[]) => void
    onHoldFailed?: (objects: BookableObject[], ticketTypes: TicketTypeJson[]) => void
    onHoldSucceeded?: (objects: BookableObject[], ticketTypes: TicketTypeJson[]) => void
    onHoldTokenExpired?: () => void
    onReleaseHoldFailed?: (objects: BookableObject[], ticketTypes: TicketTypeJson[]) => void
    onReleaseHoldSucceeded?: (objects: BookableObject[], ticketTypes: TicketTypeJson[]) => void
    onSelectionInvalid?: (violations: string[]) => void
    onSelectionValid?: () => void
    onSessionInitialized?: (holdToken: HoldToken) => void
    onHoldCallsInProgress?: () => void
    onHoldCallsComplete?: () => void
}

export interface EventManagerCreateOrderModeConfigOptions extends BaseEventManagerOrderModeConfigOptions {
    mode: 'createOrder'
    numberOfPlacesToSelect?: number
    partySize?: number
}

export interface EventManagerEditOrderModeConfigOptions extends BaseEventManagerOrderModeConfigOptions {
    mode: 'editOrder'
    order: (string | SelectedAmount)[]
}

export interface EventManagerStaticModeConfigOptions extends BaseEventManagerConfigOptions, WithEvents {
    mode: 'static'
    onObjectMouseOver?: (object: SelectableObject) => void
    onObjectMouseOut?: (object: SelectableObject) => void
    tooltipContents?: (object: object) => string
}

export type EventManagerConfigOptions =
    | EventManagerManageObjectStatusesModeConfigOptions
    | EventManagerManageChannelsModeConfigOptions
    | EventManagerManageCategoriesModeConfigOptions
    | EventManagerSelectModeConfigOptions
    | EventManagerFilterSectionsModeConfigOptions
    | EventManagerStaticModeConfigOptions
    | EventManagerCreateOrderModeConfigOptions
    | EventManagerEditOrderModeConfigOptions
    | (BaseEventManagerConfigOptions & WithEvent)

export type ChartDesignerConfigOptions =
    | ChartDesignerNormalModeConfigOptions
    | ChartDesignerReadOnlyModeConfigOptions
    | ChartDesignerSafeModeConfigOptions

export type ChartDesignerMode = 'normal' | 'readOnly' | 'safe'

export interface BaseChartDesignerConfigOptions {
    mode?: ChartDesignerMode
    canvasColorScheme?: 'auto' | 'light' | 'dark'
    chartKey?: string
    container?: Element
    divId?: string
    /**
     * Documentation: {@link https://docs.seats.io/docs/embedded-designer/configuration-features}
     */
    features?: {
        disabled?: (keyof ChartDesignerFeatures)[]
        enabled?: (keyof ChartDesignerFeatures)[]
        readOnly?: ('chartName' | 'categoryList' | 'categoryKeys')[]
    }
    /**
     * Documentation: {@link https://docs.seats.io/docs/embedded-designer/configuration-language}
     */
    language?: 'de' | 'en' | 'es' | 'fr' | 'pt' | 'it' | 'ar' | 'pl' | 'nl'
    onChartCreated?: (chartKey: string) => void
    onChartPublished?: (chartKey: string) => void
    onChartUpdated?: (chartKey: string) => void
    onDesignerRendered?: (designer: ChartDesigner) => void
    onDesignerRenderingFailed?: (designer: ChartDesigner) => void
    onExitRequested?: () => void
    openDraftDrawing?: boolean
    openLatestDrawing?: boolean
    secretKey: string
}

export interface ChartDesignerNormalModeConfigOptions extends BaseChartDesignerConfigOptions {
    mode?: 'normal'
}

export interface ChartDesignerReadOnlyModeConfigOptions extends BaseChartDesignerConfigOptions {
    mode: 'readOnly'
}

export interface ChartDesignerSafeModeConfigOptions extends BaseChartDesignerConfigOptions {
    mode: 'safe',
    safeModeOptions?: {
        allowDeletingObjects?: boolean,
        allowEditingAreaCapacity?: boolean
    }
}

export interface ChartDesignerFeatures {
    '3D'?: boolean
    '3D.billboards'?: boolean
    '3D.walls'?: boolean
    'tables.bookAsAWhole'?: boolean
    'tables.generalAdmission'?: boolean
    'tables.variableOccupancy'?: boolean
    'venueType.simple'?: boolean
    'venueType.withSectionsAndFloors'?: boolean
    'venueType.withZones'?: boolean
    areas?: boolean
    backgroundImage?: boolean
    booths?: boolean
    categoryKeys?: boolean
    categoryList?: boolean
    chartName?: boolean
    contextActions?: boolean
    displayedLabels?: boolean
    firstTimeTutorial?: boolean
    focalPoint?: boolean
    icons?: boolean
    images?: boolean
    labeling?: boolean
    multipleFloors?: boolean
    nodes?: boolean
    objectProperties?: boolean
    playingFields?: boolean
    publishedSectionLabel?: boolean
    publishing?: boolean
    referenceChart?: boolean
    rows?: boolean
    sectionZones?: boolean
    sections?: boolean
    shapes?: boolean
    tables?: boolean
    texts?: boolean
    viewFromYourSeat?: boolean
}

export interface ChartDesigner extends Pick<SeatingChart, | 'render' | 'destroy'> {
}

export type ConfigChange = Pick<
    ChartRendererConfigOptions,
    | 'availableCategories'
    | 'channels'
    | 'extraConfig'
    | 'filteredCategories'
    | 'filters'
    | 'maxSelectedObjects'
    | 'numberOfPlacesToSelect'
    | 'objectColor'
    | 'objectLabel'
    | 'pricing'
    | 'unavailableCategories'
> & {
    partySize?: number
}

type ChartRendererBuiltInStrings = { [key in ChartRendererStringKey]: string }
type EventAndChartManagerBuiltInStrings = { [key in EventAndChartManagerStringKey]: string }

export type AnyString<T> = T & { [key: string]: string }
export type LiteralUnion<T extends string> = T | {};
export type ChartRendererStrings = AnyString<Partial<ChartRendererBuiltInStrings>>
export type EventAndChartManagerStrings = AnyString<Partial<EventAndChartManagerBuiltInStrings>>

export type ChartRendererStringKey =
    | 'accessibility'
    | 'accessible'
    | 'accessibleSeat'
    | 'accessibleSpace'
    | 'aisleSeat'
    | 'allFeesIncluded'
    | 'allFloors'
    | 'and'
    | 'available.places'
    | 'available.seats'
    | 'back'
    | 'bar'
    | 'bench'
    | 'booth'
    | 'browseRows'
    | 'cancel'
    | 'cartServices'
    | 'categories'
    | 'chair'
    | 'chooseFromAList'
    | 'choosePartySize'
    | 'choosePriceLevel'
    | 'choosePriceLevels'
    | 'chooseTickets'
    | 'clickToDeselect'
    | 'clickToDeselectPlaces'
    | 'clickToFilterCategories'
    | 'clickToSelect'
    | 'clickToSelectPlaces'
    | 'clickToView'
    | 'close'
    | 'closeFullScreen'
    | 'companionSeat'
    | 'confirm'
    | 'couch'
    | 'deselect'
    | 'deselectOthersFirst'
    | 'done'
    | 'entrance'
    | 'excludingFees'
    | 'feeExcluded'
    | 'feeIncluded'
    | 'fewerPlaces'
    | 'firstSelectAccessibleSeat'
    | 'floor'
    | 'floors'
    | 'goToFloor'
    | 'hearingImpaired'
    | 'holdFailedModalBodyBecauseBadRequest'
    | 'holdFailedModalBodyBecauseNetworkIssue'
    | 'holdFailedModalBodyBecauseOther'
    | 'holdReleaseFailedModalBodyBecauseBadRequest'
    | 'holdReleaseFailedModalBodyBecauseNetworkIssue'
    | 'holdReleaseFailedModalBodyBecauseOther'
    | 'legend'
    | 'liftUpArmrests'
    | 'limitedLegroom'
    | 'listPlaces'
    | 'maxSelectionReached'
    | 'maxSelectionReachedWithNumber'
    | 'moreExtraCategories'
    | 'morePlaces'
    | 'moveCamera'
    | 'multipleTicketsAvailableInSection'
    | 'next'
    | 'noLongerAvailable'
    | 'none'
    | 'noOrphanSeats'
    | 'noPartySize'
    | 'notAvailable'
    | 'notEnoughPlacesAvailable'
    | 'notEnoughPlacesToSelectLeft'
    | 'openFullScreen'
    | 'partySize'
    | 'pickBooth'
    | 'pickCategory'
    | 'pickPlace'
    | 'pickRow'
    | 'pickRowOrSection'
    | 'pickSeats'
    | 'pickSection'
    | 'pickTable'
    | 'pickZone'
    | 'plusSize'
    | 'previous'
    | 'price.per.place'
    | 'priceFilter'
    | 'priceFilter.highest'
    | 'priceFilter.lowest'
    | 'priceFilter.range'
    | 'readMore'
    | 'renderingFailed'
    | 'resale'
    | 'restrictedView'
    | 'rotateCamera'
    | 'row'
    | 'seat'
    | 'seats'
    | 'section'
    | 'sectionAvailability.none'
    | 'select-lasso'
    | 'select-rectangle'
    | 'select'
    | 'selected'
    | 'selectExactlyXplaces'
    | 'selectionTool'
    | 'selectionToolsHintDeselect'
    | 'selectMaxXplaces'
    | 'selectMinXplaces'
    | 'selectMorePlaces'
    | 'selectQuantity'
    | 'selectRows'
    | 'selectXplaces'
    | 'selectXtoYplaces'
    | 'semiAmbulatorySeat'
    | 'sessionExpired'
    | 'sessionExpiredAllPlacesReleased'
    | 'sessionExpiredStartOver'
    | 'signLanguageInterpretation'
    | 'singlePlaceToSelectLeft'
    | 'singleTicketAvailableInSection'
    | 'soldOut'
    | 'stepper.max'
    | 'stepper.min'
    | 'stepThrough.placesSelected'
    | 'stool'
    | 'switchTo2D'
    | 'switchTo3D'
    | 'table'
    | 'tapToFilterCategories'
    | 'tapToView'
    | 'ticketsAvailableFrom'
    | 'unavailable'
    | 'unavailablePlace'
    | 'useMetaKeyToZoom'
    | 'vertigo'
    | 'wheelchairSpaceTypeFixedSeatInPlace'
    | 'wheelchairSpaceTypeNoSeatInPlace'
    | 'x.available.places'
    | 'x.available.seats'
    | 'x.places'
    | 'x.to.y.places'
    | 'zone'
    | 'zoom'
    | 'zoomOut'

export type EventAndChartManagerStringKey =
    | 'accessible'
    | 'accessibleSeat'
    | 'accessibleSpace'
    | 'aisleSeat'
    | 'allPlacesAvailable'
    | 'allTablesWillBeBookableBySeat'
    | 'allTablesWillBeBookableByTable'
    | 'anEventInSeasonChannelForEvent'
    | 'anEventInSeasonChannelForPartialSeason'
    | 'anEventInSeasonChannelForTopLevelSeason'
    | 'applyChanges'
    | 'assign.x.places.to'
    | 'assignedToChannelInSeasonEvent'
    | 'assignedToChannelInSeasonPartialSeason'
    | 'assignedToChannelInSeasonTopLevelSeason'
    | 'book'
    | 'bookableBySeat'
    | 'bookableByTable'
    | 'bookBySeatsOnly'
    | 'bookByTablesOnly'
    | 'booked'
    | 'bookNumPlaces'
    | 'cannotBeMarkedAs'
    | 'cantManuallyEnableAndDisableSameSeat'
    | 'cartServices'
    | 'categories'
    | 'change'
    | 'channelName'
    | 'channelNameRequired'
    | 'channelNameUnique'
    | 'channels'
    | 'clickToBook'
    | 'clickToChange'
    | 'clickToDisableSeats'
    | 'clickToMarkAs'
    | 'clickToRelease'
    | 'clickToUndo'
    | 'close'
    | 'combinedForSaleChangesMessage'
    | 'companionSeat'
    | 'confirmAllBookableBySeat'
    | 'confirmAllBookableByTable'
    | 'confirmLeaveChangesWillBeLost'
    | 'confirmRemovePriceModifier'
    | 'confirmResetObjectCategories'
    | 'confirmResetObjectPriceModifiers'
    | 'confirmResetObjectPriceModifiersToSeason'
    | 'confirmResetTableBookingModes'
    | 'confirmUnassignAndRemoveChannel'
    | 'createChannel'
    | 'createPriceModifier'
    | 'defaultChannel'
    | 'defaultChannelHint'
    | 'delete'
    | 'deletePriceModifier'
    | 'disable'
    | 'disableDiagonalSeatsInFrontAndBehind'
    | 'disabledSeat'
    | 'disabledSeats'
    | 'disableSeats'
    | 'disableSeatsInFrontAndBehind'
    | 'done'
    | 'duplicate'
    | 'editOrderIncludedInOrder'
    | 'editOrderPlaceAdded'
    | 'editOrderPlaceRemoved'
    | 'editOrderPlacesAdded'
    | 'editOrderPlacesAddedAndRemoved'
    | 'editOrderPlacesRemoved'
    | 'editOrderTicketTypeChanged'
    | 'enable'
    | 'enableMaxGroupSizeHint'
    | 'entirelyForSale'
    | 'entirelyNotForSale'
    | 'error'
    | 'errors'
    | 'extraPlace'
    | 'extraPlaces'
    | 'fixError'
    | 'forSale'
    | 'forSaleWillNotConsumeSaveMessage'
    | 'free'
    | 'generalAdmissionTable'
    | 'goBack'
    | 'hearingImpaired'
    | 'liftUpArmrests'
    | 'limitedLegroom'
    | 'manage'
    | 'manageCategoriesView'
    | 'manageChannels'
    | 'managePriceModifiers'
    | 'manuallyDisabled'
    | 'manuallyDisabledSeat'
    | 'manuallyDisabledSeats'
    | 'manuallyDisableSeats'
    | 'manuallyEnabledSeat'
    | 'manuallyEnabledSeats'
    | 'manuallyEnableSeats'
    | 'markAs'
    | 'markNumObjectsAs'
    | 'markNumPlacesAsNotForSale'
    | 'maxGroupSize'
    | 'maxOccupancy'
    | 'maxOccupancyPlaces'
    | 'noCategory'
    | 'noChannel'
    | 'noChannelsCreated'
    | 'noPlacesAvailable'
    | 'noPriceModifier'
    | 'noPriceModifiersCreated'
    | 'noSeasonChannelsCreated'
    | 'notForSale'
    | 'notForSaleInSeason'
    | 'notForSaleWillConsumeSaveMessage'
    | 'numberOfDisabledAisleSeats'
    | 'numberOfDisabledSeatsToTheSides'
    | 'numberOfPlacesNotForSaleError'
    | 'numExtraPlacesWillBeBooked'
    | 'numObjectsMarkedAs'
    | 'numPlacesAssignedToChannels'
    | 'numPlacesBooked'
    | 'numPlacesNotForSale'
    | 'numPlacesWillBeReleased'
    | 'numSavesForSaleRemaining'
    | 'numSavesNotForSaleRemaining'
    | 'numWillBeBookableBySeat'
    | 'numWillBeBookableByTable'
    | 'object'
    | 'objectFoundLabel'
    | 'objects'
    | 'objectWillBeBooked'
    | 'objectWillBeReleased'
    | 'oneGroupPerTable'
    | 'oneGroupPerTableHint'
    | 'partiallyNotForSale'
    | 'place'
    | 'places'
    | 'placesBooked'
    | 'placesByChannel'
    | 'placesNotForSale'
    | 'placesUnavailable'
    | 'plusSize'
    | 'pressToFocus'
    | 'pressToFocusWithinFloor'
    | 'priceModifierName'
    | 'priceModifierNameRequired'
    | 'priceModifierNameUnique'
    | 'priceModifiers'
    | 'release'
    | 'releaseNumPlaces'
    | 'resale'
    | 'reservedByToken'
    | 'resetToDefaultCategory'
    | 'resetToDefaults_help_categories'
    | 'resetToDefaults_help_makeAllBookBySeat'
    | 'resetToDefaults_help_makeAllBookByTable'
    | 'resetToDefaults_help_priceModifiers'
    | 'resetToDefaults_help_seasonPriceModifiers'
    | 'resetToDefaults_help'
    | 'resetToDefaults'
    | 'restrictedView'
    | 'save'
    | 'savedTooManyTimes'
    | 'saves'
    | 'searchByObjectLabel'
    | 'seasonBooked'
    | 'seasonBookedInCurrentEvent'
    | 'seasonBookedInCurrentSeason'
    | 'seasonBookedInEvents'
    | 'seasonCategoriesNotEditableNotice'
    | 'seasonChannelsNotEditableNotice'
    | 'seasonPriceModifier'
    | 'seasonPriceModifiersNotEditableNotice'
    | 'seasonTableBookingModeNotEditableNotice'
    | 'seasonUnavailableFromEventBookings'
    | 'seat_booked_table_unavailable'
    | 'select'
    | 'selectMode'
    | 'selectRows'
    | 'selectWholeRow'
    | 'semiAmbulatorySeat'
    | 'serverFailCheckInternet'
    | 'showPopoverOnHover'
    | 'showRowLabels'
    | 'showSeatLabels'
    | 'signLanguageInterpretation'
    | 'somethingWentWrong'
    | 'success'
    | 'table_booked_seats_unavailable'
    | 'table'
    | 'tableBookingModeAllBySeat'
    | 'tableBookingModeAllByTable'
    | 'tableBookingModeCustom'
    | 'tableBookingModeInherit'
    | 'tables'
    | 'thisIsAPreview'
    | 'undo'
    | 'useChannelColors'
    | 'variableOccupancyTable'
    | 'vertigo'
    | 'wheelchairSpaceTypeFixedSeatInPlace'
    | 'wheelchairSpaceTypeNoSeatInPlace'
    | 'wholeArea'
    | 'willBeBookableBySeat'
    | 'willBeBookableByTable'
    | 'willBeMarkedAs'
    | 'xMore'
    | 'xNotForSale'
    | 'xObjectsFound'

export type ChartRendererCallbacks = {
    onChartRendered?: (chart: SeatingChart) => void
    onChartRenderingFailed?: (chart: SeatingChart) => void
    onChartRerenderingStarted?: (chart: SeatingChart) => void
    onFilteredCategoriesChanged?: (categories: Category[]) => void
    onFloorChanged?: (floor?: Floor) => void
    onFullScreenClosed?: () => void
    onFullScreenOpened?: () => void
    onHoldFailed?: (objects: BookableObject[], ticketTypes: TicketTypeJson[]) => void
    onHoldSucceeded?: (objects: BookableObject[], ticketTypes: TicketTypeJson[]) => void
    onHoldTokenExpired?: () => void
    onObjectClicked?: (object: SelectableObject) => void
    onObjectMouseOut?: (object: SelectableObject) => void
    onObjectMouseOver?: (object: SelectableObject) => void
    onObjectSelected?: (object: SelectableObject, selectedTicketType: TicketTypeJson) => void
    onObjectDeselected?: (object: SelectableObject, selectedTicketType: TicketTypeJson) => void
    onObjectStatusChanged?: (object: BookableObject) => void
    onReleaseHoldFailed?: (objects: BookableObject[], ticketTypes: TicketTypeJson[]) => void
    onReleaseHoldSucceeded?: (objects: BookableObject[], ticketTypes: TicketTypeJson[]) => void
    /**
     * @deprecated
     */
    onSelectedObjectBooked?: (object: BookableObject) => void
    onSelectedObjectUnavailable?: (object: BookableObject) => void
    onSelectionInvalid?: (violations: string[]) => void
    onSelectionValid?: () => void
    onSessionInitialized?: (holdToken: HoldToken) => void
    onHoldCallsInProgress?: () => void
    onHoldCallsComplete?: () => void
}

export type EventManagerCallbacks =
    Pick<ChartRendererCallbacks, 'onObjectSelected' | 'onObjectDeselected' | 'onObjectClicked' | 'onFullScreenOpened' | 'onFullScreenClosed'>
    & {
    onChartRendered?: (chart: EventManager) => void
    onChartRenderingFailed?: (chart: EventManager) => void
    onChartRerenderingStarted?: (chart: EventManager) => void
    onSubmitFailed?: () => void
    onSubmitSucceeded?: () => void
}

export interface Legend {
    /**
     * Set this property to true to hide non selectable categories in the legend. A non selectable category is a category for which there are no selectable objects on the chart.
     * By default, even categories without selectable objects are shown in the legend.
     * @default false
     */
    hideNonSelectableCategories?: boolean
    /**
     * Set this property to true to hide the gray "Not Available" item in the legend.
     * @default false
     */
    hideUnavailableLegendItem?: boolean
    /**
     * Set this property to true to only show category labels in the legend, without pricing information. Cannot be used in combination with `legend.hideCategoryName: true`.
     * @default false
     */
    hidePricing?: boolean
    /**
     * Set this property to true to only show pricing information in the legend, without the category name. Cannot be used in combination with `legend.hidePricing: true`.
     * @default false
     */
    hideCategoryName?: boolean
}

export type Region = 'eu' | 'na' | 'sa' | 'oc'

export type Floor = {
    name: string,
    categories?: Category[]
}

export type Category = {
    accessible: boolean
    color: string
    key: CategoryKey
    label: string
    pricing: { price: number, formattedPrice: string, fee?: number },
    hasSelectableObjects: boolean
}

export type Zone = {
    key: string
    label: string | null
}

export type HoldToken = {
    token: string,
    expiresAt: string,
    expiresInSeconds: number
}

export type StyleOverride = {
    font?: 'Inter' | 'Roboto' | 'Montserrat' | 'WorkSans' | 'NotoSansHK' | 'Lato' | 'NunitoSans'
    cornerRadius?: 'round' | 'square'
    buttonShape?: 'round' | 'square'

    /**
     * @deprecated
     */
    fontWeight?: 'bolder' | 'minMax'
    /**
     * @deprecated
     */
    borderRadius?: 'none' | 'max' | 'asymmetrical'
    /**
     * @deprecated
     */
    border?: '3d' | 'thick'
    /**
     * @deprecated
     */
    padding?: 'spacious'
    /**
     * @deprecated
     */
    buttonFace?: 'fillEnabled' | 'fillHighlightedOption'
}

export type ExtraConfig = Dict<any>

export type SelectionLimiter =
    number
    | (TotalLimiter | TicketTypeLimiter | CategoryLimiter | CategoryAndTicketLimiter)[]

export type TotalLimiter = {
    total: number
}

export type TicketTypeLimiter = {
    ticketType: string
    quantity: number
}

export type CategoryLimiter = {
    category: CategoryKey
    quantity: number
}

export type CategoryAndTicketLimiter = {
    category: CategoryKey
    ticketTypes: TicketTypeLimiter[]
}

export interface ChartRendererObjectTooltip {
    /**
     * If true, a "Click to select" or "Click to deselect" message will be displayed on bookable objects when selection is allowed.
     * @default true
     */
    showActionHint?: boolean
    /**
     * If true, the amount of available seats of the section or general admission will be displayed.
     * @default false
     */
    showAvailability?: boolean
    /**
     * If true, the object's category color and name will be displayed.
     * @default true
     */
    showCategory?: boolean
    /**
     * If true, the section name, row number and/or seat number of the object will be visible. If false, no labeling will be shown.
     * @default true
     */
    showLabel?: boolean
    /**
     * If true, the price range of the object's category will be visible.
     * @default true
     */
    showPricing?: boolean
    /**
     * If true, a notice will be displayed on the tooltip if the object is unavailable.
     * @default true
     */
    showUnavailableNotice?: boolean
    /**
     * If true, a labels will be displayed in a hierarchy-based styling, improving readability. If false, labels will be displayed as flat text.
     * @default true
     */
    stylizedLabel?: boolean
    /**
     * If true, a popup will show up when selecting an object on mobile containing the same information as the desktop tooltip, seen on hover. A button must be pressed to confirm the selection. If false, selection is done instantly but no information regarding the object is shown to the user. If unset, it will automatically attempt to show it unless an onObjectClicked parameter is passed in.
     * @default auto
     */
    confirmSelectionOnMobile?: boolean | 'auto'
}

export interface ChartRendererObjectPopover {
    /**
     * If true, the amount of available seats of the section or general admission will be displayed.
     * @default false
     */
    showAvailability?: boolean
    /**
     * If true, the object's category color and name will be displayed.
     * @default true
     */
    showCategory?: boolean
    /**
     * If true, the entrance of the object will be displayed, if it has one.
     * @default false
     */
    showEntrance?: boolean
    /**
     * If true, the section label, row label and/or seat label of the object will be visible. If false, no labeling will be shown.
     * @default true
     */
    showLabel?: boolean
    /**
     * If true, the price range of the object's category will be visible.
     * @default true
     */
    showPricing?: boolean
    /**
     * If true, a notice will be displayed on the popover if the object is unavailable.
     * @default true
     */
    showUnavailableNotice?: boolean
    /**
     * If true, a labels will be displayed in a hierarchy-based styling, improving readability. If false, labels will be displayed as flat text.
     * @default true
     */
    stylizedLabel?: boolean
    /**
     * Defines behavior when interacting with objects that don't have ticket types for pointing input devices (typically laptops, desktops) and touch input devices (typically phones, tablets)
     * - If set to 'always', the popover will show a confirmation prompt when clicking or tapping an object with any kind of input device, instead of selecting them directly.
     * - If set to 'touch', the popover will show a confirmation prompt when tapping an object on touch input devices, instead of selecting them directly. For pointing input devices it will still show on hover.
     * - If set to 'never', the popover will only show on hover when using a pointing input device, but not show on touch input devices and instead select objects directly on tap.
     * - If set to 'auto', it will behave just like 'touch', except that no popover will be shown on touch input devices when tapping on an object if the onObjectClicked parameter is passed in.
     * @default 'auto'
     */
    confirmSelection?: 'auto' | 'always' | 'touch' | 'never',
    /**
     * If true, choosing a ticket type in a prompt will not immediately make a selection, but instead keep the modal open for the user to pick a different option, cancel, or confirm the choice.
     * @default false
     */
    confirmTicketTypeSelection?: boolean
}

export type Language =
    | 'ar'
    | 'be'
    | 'bg'
    | 'ca'
    | 'cs'
    | 'cy'
    | 'da'
    | 'de'
    | 'el'
    | 'en'
    | 'es'
    | 'et'
    | 'fa'
    | 'fi'
    | 'fr'
    | 'hr'
    | 'he'
    | 'hu'
    | 'it'
    | 'ja'
    | 'ku'
    | 'lt'
    | 'lv'
    | 'no'
    | 'nl'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sl'
    | 'sr'
    | 'sv'
    | 'tr'
    | 'uk'
    | 'zh-Hans'
    | 'zh-Hant'

export type CategoryFilter = {
    /**
     * If true, the category filter will be visible.
     * @default false
     */
    enabled?: boolean
    /**
     * If true, multiple categories can be selected at once.
     * @default true
     */
    multiSelect?: boolean
    /**
     * If true, the chart will zoom in or out to fit in the viewport the filtered objects.
     * @default false
     */
    zoomOnSelect?: boolean
    /**
     * Sort categories by property, or use `none` for the order they are defined on the chart
     * @default price
     */
    sortBy?: 'none' | 'name' | 'price' | 'priceDescending'
}

// Deprecated config values
export type DeprecatedConfigProperties = {
    /**
     * @deprecated Use `selectionValidators` instead. Read more at {@link https://docs.seats.io/docs/renderer-config-selectionvalidators}
     */
    allowOrphanSeats?: boolean
    /**
     * @deprecated Use `selectionValidators` instead. Read more at {@link https://docs.seats.io/docs/renderer-config-selectionvalidators}
     */
    orphanSeats?: string
    /**
     * @deprecated Use `popoverInfo` instead.
     */
    customTooltipText?: boolean
    /**
     * @deprecated Use `colorScheme`, `colors`, `stylePreset` and `style` instead. Read more at {@link https://docs.seats.io/docs/renderer-style-your-floor-plan}
     */
    tooltipStyle?: string
    /**
     * @deprecated
     */
    isObjectSelectable?: Function
    /**
     * @deprecated Use {@link https://docs.seats.io/docs/renderer-config-objectcategories objectCategories} instead.
     */
    objectCategory?: Function
    /**
     * @deprecated Use the chart designer to indicate which row labels are shown.
     */
    showRowLabels?: boolean
    /**
     * @deprecated Use {@link https://docs.seats.io/docs/renderer/colorscheme/ colorScheme} instead.
     */
    themePreset?: string
    /**
     * @deprecated Use {@link https://docs.seats.io/docs/renderer/colors/ colors} instead.
     */
    themeColors?: any
    /**
     * @deprecated Seats.io now uses native scrolling - no need to implement `onScrolledOutOfBoundsVertically` anymore.
     */
    onScrolledOutOfBoundsVertically?: () => void
    /**
     * @deprecated Use {@link https://docs.seats.io/docs/renderer-config-session session} instead.
     */
    holdOnSelect?: boolean
    /**
     * @deprecated Use `showSectionContents: "always"` instead.
     */
    alwaysShowSectionContents?: boolean
    /**
     * @deprecated
     */
    showRowLines?: boolean
}

export type ChartRendererMode = 'normal' | 'print' | 'spotlight' | 'static'

export type EventManagerMode =
    | 'filterSections'
    | 'manageCategories'
    | 'manageChannels'
    | 'manageForSaleConfig'
    | 'manageObjectStatuses'
    | 'manageTableBooking'
    | 'select'
    | 'static'
    | 'createOrder'
    | 'editOrder'

export type FlatPrice = {
    originalPrice?: number
    price: number
    fee?: number
}

export type SimplePricing = {
    category: CategoryKey
    channels?: ChannelPricing[]
    priceModifiers?: SimplePriceModifierPricing[]
} & FlatPrice

export type SimplePricingForObjects = {
    objects: string[]
    channels?: ChannelPricing[]
    priceModifiers?: never
} & FlatPrice

export type MultiLevelPricing = {
    category: CategoryKey,
    ticketTypes: TicketType[]
    channels?: ChannelPricing[]
    priceModifiers?: MultiLevelPriceModifierPricing[]
}

export type MultiLevelPricingForObjects = {
    objects: string[]
    ticketTypes: TicketType[]
    priceModifiers?: never
}

export type SimplePricingForListing = {
    listing: string
    priceModifiers?: never
} & FlatPrice

export type MultiLevelPricingForListing = {
    listing: string
    ticketTypes: TicketType[]
    priceModifiers?: never
}

export type ChannelPricing = (SimpleChannelPricing | MultiLevelChannelPricing)

export type SimpleChannelPricing = {
    channel: string
} & FlatPrice

export type MultiLevelChannelPricing = {
    channel: string
    ticketTypes: TicketType[]
}

export type SimplePriceModifierPricing = {
    priceModifier: PriceModifierKey
} & FlatPrice

export type MultiLevelPriceModifierPricing = {
    priceModifier: PriceModifierKey
    ticketTypes: TicketType[]
}


export type TicketType = {
    ticketType: string
    label?: string,
    description?: string
    primary?: boolean
    unavailable?: boolean
    unavailableReason?: 'unavailable' | 'soldOut' | (string & {})
} & FlatPrice

export type PricingForCategory = (SimplePricing | MultiLevelPricing)
export type PricingForObjects = (SimplePricingForObjects | MultiLevelPricingForObjects)
export type PricingForListing = (SimplePricingForListing | MultiLevelPricingForListing)

// Legacy types for backwards compatibility
type LegacyTicketType = Omit<TicketType, 'fee'>
type LegacySimplePriceModifierPricing = Omit<SimplePriceModifierPricing, 'fee'>
type LegacyMultiLevelPriceModifierPricing = Omit<MultiLevelPriceModifierPricing, 'ticketTypes'> & { ticketTypes: LegacyTicketType[] }
type LegacySimplePricing = Omit<SimplePricing, 'fee' | 'priceModifiers'> & { priceModifiers?: LegacySimplePriceModifierPricing[] }
type LegacyMultiLevelPricing = Omit<MultiLevelPricing, 'ticketTypes' | 'priceModifiers'> & { ticketTypes: LegacyTicketType[], priceModifiers?: LegacyMultiLevelPriceModifierPricing[] }
type LegacySimplePricingForObjects = Omit<SimplePricingForObjects, 'fee'>
type LegacyMultiLevelPricingForObjects = Omit<MultiLevelPricingForObjects, 'ticketTypes'> & { ticketTypes: LegacyTicketType[] }
type LegacyPricingForCategory = (LegacySimplePricing | LegacyMultiLevelPricing)
type LegacyPricingForObjects = (LegacySimplePricingForObjects | LegacyMultiLevelPricingForObjects)
export type LegacyPricing = (LegacyPricingForCategory | LegacyPricingForObjects)[]

export type Pricing = {
    allFeesIncluded?: boolean
    priceFormatter?: (price: number) => string
    prices: (PricingForCategory | PricingForObjects | PricingForListing)[],
    showSectionPricingOverlay?: boolean
} | LegacyPricing

export type SelectionValidator =
    SelectionValidatorNoOrphanSeats
    | SelectionValidatorConsecutiveSeats
    | SelectionValidatorMinimumSelectedPlaces
    | SelectionValidatorCompanionSeats

interface SelectionValidatorNoOrphanSeats {
    type: 'noOrphanSeats'
    mode?: 'strict' | 'lenient' | 'superStrict'
    highlight?: boolean
    ignoreCategories?: boolean
    ignoreResale?: boolean
}

interface SelectionValidatorConsecutiveSeats {
    type: 'consecutiveSeats'
}

interface SelectionValidatorMinimumSelectedPlaces {
    type: 'minimumSelectedPlaces'
    minimum: number
}

interface SelectionValidatorCompanionSeats {
    type: 'companionSeats'
    enabled?: boolean
}

export interface SelectableAmount {
    label: string
    amount: number
}

export enum OrderChangeType {
    PLACE_ADDED = 'PLACE_ADDED',
    PLACE_REMOVED = 'PLACE_REMOVED',
    TICKET_TYPE_CHANGED = 'TICKET_TYPE_CHANGED'
}

export interface OrderChange {
    type: OrderChangeType
    object: string
    ticketType?: string
}

export interface CategoryToJSON {
    label: string
    color: string
    accessible: boolean
    key: CategoryKey
    pricing: PricingJson | null
    isFiltered: boolean
    hasSelectableObjects?: boolean
}

export interface PriceModifier {
    key: PriceModifierKey
    name: string
    color: string
}

export interface PricingJson {
    price?: PriceType
    formattedPrice?: PriceType
    ticketTypes?: TicketTypeJsonForPricing[]
}

interface TicketTypeJsonForPricing {
    ticketType?: string
    price?: PriceType
    label?: string
    formattedPrice?: PriceType
}

interface TicketTypeJsonWithoutPrice {
    ticketType?: string
    label?: string
    description?: string
}

export interface TicketTypeJson {
    ticketType: string
    price: number
    fee?: number
    originalPrice?: number,
    label?: string
    description?: string
    formattedPrice: string
    formattedOriginalPrice?: string
}

interface Labels {
    own: string
    displayedLabel: string
    parent?: string
    section?: string
}

export type PriceType = number | string

export interface InteractiveObject {
    readonly label: string
    readonly labels: Labels
    readonly floor?: string
    readonly zone?: string
}

export type TableType = 'bookByTable' | 'bookBySeat' | 'variableOccupancy' | 'generalAdmission'

export interface NonBookableTable extends InteractiveObject {
    readonly seats: Seat[]
    readonly center: { x: number; y: number }
    readonly category?: CategoryToJSON
    readonly tableType: TableType
}

export interface NonBookableTableSeat extends InteractiveObject {
    readonly center: { x: number; y: number }
    readonly restrictedView: boolean
    readonly companionSeat: boolean
    readonly accessible: boolean
    readonly parent: { type: 'row' | 'table' }
}

export type WheelchairSpaceType = 'WHEELCHAIR_ACCESSIBLE_SEAT' | 'WHEELCHAIR_SPACE'

export interface AbstractSelectableObject extends InteractiveObject, Readonly<Record<FilterableAccessibleType, boolean | undefined>> {
    readonly objectType: string
    readonly selected: boolean
    readonly selectedTicketType: string | undefined
    readonly wheelchairSpaceType: WheelchairSpaceType | undefined
    readonly restrictedView: boolean | undefined
    readonly vertigo: boolean | undefined
    readonly limitedLegroom: boolean | undefined
    readonly companionSeat: boolean | undefined
    readonly displayObjectType: string | undefined
    readonly category?: CategoryToJSON
    readonly priceModifier?: PriceModifier
    readonly pricing: PricingJson
    readonly selectable?: boolean

    select: (ticketType?: string) => Promise<void>
    deselect: (ticketType?: string) => Promise<void>
}

export interface Section extends InteractiveObject {
    readonly objectType: 'section'
    readonly numberOfSelectableObjects: number
    readonly numberOfSelectedObjects: number
    readonly selectableCategories: CategoryKey[]
    readonly entrance: string | null
    readonly isInteractive: boolean
    readonly sectionCategory?: CategoryToJSON
}

export interface InteractiveSection extends AbstractSelectableObject {
    readonly objectType: 'section'
    readonly ticketListing: ListingBySection
}

export interface AbstractBookableObject extends AbstractSelectableObject {
    /**
     * Set to one of the predefined values `free`, `reservedByToken`, `booked` or use a custom status.
     */
    readonly status: LiteralUnion<'booked' | 'free' | 'reservedByToken'>
    readonly extraData: {} | undefined
    readonly forSale: boolean
    readonly dataPerEvent: Dict<object>
    readonly seasonStatusOverriddenQuantity: number
    readonly entrance: string | null
    readonly resaleListingId?: string

    // renderer properties
    inSelectableChannel?: boolean
    hashedChannelKey?: string
    isInChannel?: (channelKey: string) => boolean

    /**
     * Only available in the Event Manager
     */
    channel?: Channel
}

export interface Seat extends AbstractBookableObject {
    readonly objectType: 'Seat'
    readonly center: { x: number; y: number }
    readonly isOrphan: boolean
    readonly viewFromSeatUrl?: string
    readonly parent: { type: 'row' | 'table' }

    pulse: () => Promise<void>
    unpulse: () => Promise<void>
}

export interface Booth extends AbstractBookableObject {
    readonly objectType: 'Booth'
}

export interface Table extends AbstractBookableObject {
    readonly objectType: 'Table'
    readonly seats: NonBookableTableSeat[]
    readonly center: { x: number; y: number }
    readonly tableType: TableType
}

export type GeneralAdmissionAreaType = 'generalAdmission' | 'fixedOccupancy' | 'variableOccupancy'

export interface GeneralAdmissionArea extends AbstractBookableObject {
    readonly objectType: 'GeneralAdmissionArea'
    readonly numBooked: number
    readonly capacity: number
    readonly numFree: number
    readonly numSelected: number
    readonly selectionPerTicketType: Dict<number>
    readonly holds: Dict<Dict<number>>
    readonly dataPerEvent: Dict<object>
    readonly bookAsAWhole: boolean
    readonly labelShown: boolean
    readonly areaType: GeneralAdmissionAreaType
}

export type BookableObject = Seat | GeneralAdmissionArea | Booth | Table
export type SelectableObject = BookableObject | InteractiveSection

export interface BestAvailableConfig {
    number?: number
    categories?: CategoryKey[]
    zone?: string
    sections?: string[]
    accessibleSeats?: number
    ticketTypes?: Dict<number>
}

export interface BestAvailableHeldResult {
    objects: SelectableObject[]
    nextToEachOther?: boolean
}

export type ReportGroupedBy = 'zone'

export interface SeatingChart {
    changeConfig: (config: ConfigChange) => Promise<void>
    clearSelection: () => Promise<void>
    deselectCategories: (categories: CategoryKey[]) => Promise<void>
    deselectObjects: (objects: (string | SelectedAmount)[]) => Promise<void>
    destroy: () => void
    findObject: (label: string) => Promise<SelectableObject>
    getReportBySelectability: () => Promise<Object>
    getReportBySelectabilityGroupedBy: (groupBy: ReportGroupedBy) => Promise<Object>
    holdBestAvailable: (config: BestAvailableConfig) => Promise<BestAvailableHeldResult>
    holdToken: string
    listCategories: () => Promise<Category[]>
    listZones: () => Promise<Zone[]>
    listSelectedObjects: () => Promise<SelectableObject[]>
    render: () => SeatingChart
    rerender: () => void
    resetView: () => Promise<void>
    selectCategories: (categories: CategoryKey[]) => Promise<void>
    selectedObjects: string[]
    doSelectObjects: (objects: (string | SelectedAmount)[]) => Promise<void>
    trySelectObjects: (objects: (string | SelectedAmount)[]) => Promise<void>
    pulse: (objects: string []) => Promise<void>
    unpulse: (objects: string []) => Promise<void>
    setSpotlightObjects: (objects: string[]) => Promise<void>
    setSpotlightOnSelection: () => Promise<void>
    clearSpotlightObjects: () => Promise<void>
    startNewSession: () => Promise<void>
    zoomToFilteredCategories: () => Promise<void>
    zoomToSection: (label: string) => Section[],
    zoomToObjects: (labels: string[]) => Promise<void>
    zoomToZone: (zoneKey: string) => Promise<void>
    zoomToSelectedObjects: () => Promise<void>
}

export interface EventManager extends Pick<SeatingChart,
    | 'clearSelection'
    | 'deselectCategories'
    | 'deselectObjects'
    | 'destroy'
    | 'findObject'
    | 'listCategories'
    | 'listSelectedObjects'
    | 'selectedObjects'
    | 'render'
    | 'rerender'
    | 'resetView'
    | 'selectCategories'
    | 'trySelectObjects'
    | 'doSelectObjects'
    | 'setSpotlightObjects'
    | 'setSpotlightOnSelection'
    | 'clearSpotlightObjects'
    | 'zoomToObjects'
    | 'zoomToSection'
    | 'zoomToZone'
    | 'zoomToSelectedObjects'
    | 'pulse'
    | 'unpulse'
> {
    setHighlightedObjects(strings: string[]): void
    clearHighlightedObjects(): void
    setFilteredSection(label: string): void
    clearFilteredSection(): void
    listOrderChanges(): Promise<OrderChange[]>
}

export interface Channel {
    name: string
    key: string
    color: string
    index: number
}

export type SelectedAmount = {
    label: string
    ticketType?: string
    amount?: number
}

export type CategoryKey = string | number

export type PriceModifierKey = string

export interface Dict<T> {
    [key: string]: T
}

export type ListingBySection = {
    minPrice: number
    quantity: number
}

export interface ConfigListing {
    id: string
    objects?: string[]
    listingType?: string
    selectAsGroup?: boolean
}

export interface ListingType {
    icon?: string
    label?: string
    /**
     * The background color of the listing marker, as a CSS hex color (e.g. `#FFD700`).
     */
    backgroundColor?: string
    /**
     * The color of the listing icon, as a CSS hex color (e.g. `#000000`).
     */
    iconColor?: string
}

export type ListingTypes = Dict<ListingType>

export type FilterableAccessibleType =
    | 'accessible'
    | 'semiAmbulatorySeat'
    | 'hearingImpaired'
    | 'signLanguageInterpretation'
    | 'cartServices'
    | 'plusSize'
    | 'liftUpArmrests'
    | 'aisleSeat'

export type ListingTypeFilter = 'primary' | 'resale' | 'both'

export interface Filters {
    price?: {
        min?: number
        max?: number
    }
    categories?: CategoryKey[]
    ticketTypes?: string[]
    sections?: string[]
    accessibilityTypes?: FilterableAccessibleType[]
    listingType?: ListingTypeFilter
}

export interface FilterControls {
    category?: CategoryFilter
    price?: {
        /**
         * If true, the price filter will be visible. Cannot be used in combination with `category.enabled: true`.
         * @default false
         */
        enabled?: boolean
    }
    accessibility?: {
        /**
         * If true, the accessibility filter will be visible.
         * @default true
         */
        enabled?: boolean
    }
}

export type PartySize = number | {
    /**
     * If true, the ticket buyer is asked how many places they need before they can use the map.
     * @default false
     */
    prompt?: boolean
    /**
     * If true, a party size filter will be visible.
     * @default false
     */
    filter?: boolean
    /**
     * @default 1
     */
    min?: number
    /**
     * @default 8
     */
    max?: number
}

export type StepThrough = {
    /**
     * `hidden` keeps the button out of sight until it receives keyboard focus. `alwaysOn` shows it in the bottom left corner of the chart.
     * @default 'hidden'
     */
    display?: 'hidden' | 'alwaysOn'
}

// Runtime type helper functions
export function isBooth(object: SelectableObject): object is Booth {
    return object.objectType === 'Booth'
}

export function isSeat(object: SelectableObject): object is Seat {
    return object.objectType === 'Seat'
}

export function isGeneralAdmission(object: SelectableObject): object is GeneralAdmissionArea {
    return object.objectType === 'GeneralAdmissionArea'
}

export function isTable(object: SelectableObject): object is Table {
    return object.objectType === 'Table'
}
