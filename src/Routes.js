import React from "react";
import { Route } from "react-router-dom";

const Modules = React.lazy(() => import("./pages/Modules/Modules"));
const Login = React.lazy(() => import("./pages/Login"));
const UnitMenu = React.lazy(() => import("./Components/UnitMenu.js"));

// //Sales
// // const UnProcessed= React.lazy(() => import('./pages/Sales/UnProcess/UnProcessed'));
// // const Dashboard= React.lazy(() => import('./pages/Sales/Dashboard/Dashboard'));
// // const OrderSearch= React.lazy(() => import('./pages/Sales/NewOrder/OrderSearch'));
// // const AddOrder= React.lazy(() => import('./pages/Sales/NewOrder/AddOrder'));//Sales
// const UnProcessed = React.lazy(() => import('./pages/Sales/UnProcess/UnProcessed'));
// /* const Dashboard= React.lazy(() => import('./pages/Sales/Dashboard/Dashboard')); */
// const OrderSearch = React.lazy(() => import('./pages/Sales/NewOrder/OrderSearch'));
// // const AddOrder= React.lazy(() => import('./pages/Sales/NewOrder/AddOrder'));
// const AddOrder = React.lazy(() => import('./pages/Sales/AddOrder/BookOrderWizard'));
// const OrderItem = React.lazy(() => import('./pages/Sales/OrderItem/OrderItemSearch'));
// const CoSearch = React.lazy(() => import('./pages/Sales/CoHdr/CoHdrSearch'));
// const CoDetail = React.lazy(() => import('./pages/Sales/CoDetails/CoDetailSearch'));
// const ReviewOrder = React.lazy(() => import('./pages/Sales/AddOrder/ReviewOrder/ReviewOrderSearch'));
// const ApproveOrder = React.lazy(() => import('./pages/Sales/AddOrder/ApprovalUI/OrderApprovalSearch'));
// const ConfirmOrder = React.lazy(() => import('./pages/Sales/ConfirmedOrder/ConfirmOrderSearch'));
// const STPSearch = React.lazy(() => import('./pages/Sales/SendToProduction/STPSearch'));

//Sales
const UnProcessed = React.lazy(
  () => import("./pages/Sales/UnProcess/UnProcessed"),
);
const OrderSearch = React.lazy(
  () => import("./pages/Sales/NewOrder/OrderSearch"),
);
const AddOrder = React.lazy(
  () => import("./pages/Sales/AddOrder/BookOrderWizard"),
);
const OrderItem = React.lazy(
  () => import("./pages/Sales/OrderItem/OrderItemSearch"),
);
const CoSearch = React.lazy(() => import("./pages/Sales/CoHdr/CoHdrSearch"));
const CoDetail = React.lazy(
  () => import("./pages/Sales/CoDetails/CoDetailSearch"),
);
const ReviewOrder = React.lazy(
  () => import("./pages/Sales/AddOrder/ReviewOrder/ReviewOrderSearch"),
);
const ApproveOrder = React.lazy(
  () => import("./pages/Sales/AddOrder/ApprovalUI/OrderApprovalSearch"),
);
const ConfirmOrder = React.lazy(
  () => import("./pages/Sales/ConfirmedOrder/ConfirmOrderSearch"),
);
const STPSearch = React.lazy(
  () => import("./pages/Sales/SendToProduction/STPSearch"),
);
const approveKyc = React.lazy(
  () => import("./pages/Master/CustomerMaster/Customer/KycApproval"),
);
const ViewOrders = React.lazy(
  () => import("./pages/Sales/ConsolidatedOrders/ConsolidatedOrders"),
);

//INVOICE
const AddNewInvoice = React.lazy(
  () => import("./pages/Sales/InvoiceModule/AddNewInvoice"),
);
const InvoiceSearch = React.lazy(
  () => import("./pages/Sales/InvoiceModule/InvoiceSearch/InvoiceSearch"),
);
const ApproveInvoice = React.lazy(
  () => import("./pages/Sales/InvoiceModule/ApproveInvoice/ApproveInvoice"),
);
const ManualInvoice = React.lazy(
  () => import("./pages/Sales/InvoiceModule/ManualInvoice/ManualInvoice"),
);
const TrackOrderInvoice = React.lazy(
  () =>
    import("./pages/Sales/InvoiceModule/TrackOrderInvoice/TrackOrderInvoice"),
);

// Master
// const CustomerMaster= React.lazy(() => import('./pages/Master/Customer/CustomerMaster'));
const CustomerMaster = React.lazy(
  () => import("./pages/Master/CustomerMaster/Customer/CustomerMaster"),
);
const CustomerMasterMapping = React.lazy(
  () => import("./pages/Master/CustomerMaster/Customer/CustomerMasterMapping"),
);
const RegionMaster = React.lazy(
  () => import("./pages/Master/Region/RegionMaster"),
);
// const ProductMaster= React.lazy(() => import('./pages/Master/Product/ProductMaster'));
const ProductMaster = React.lazy(
  () => import("./pages/Master/ProductMaster/Product/ProductMaster"),
);
const ProductPrizeList = React.lazy(
  () => import("./pages/Master/Product/ProductPrizeList"),
);
const ApprovalSearch = React.lazy(
  () => import("./pages/Master/PriceApproval/ApprovalSearch"),
);
const DepMasterSearch = React.lazy(
  () => import("./pages/Master/DepartmentMaster/DepMasterSearch"),
);
const RoleSearch = React.lazy(
  () => import("./pages/Master/RoleMaster/RoleSearch"),
); //
const UserMasterSearch = React.lazy(
  () => import("./pages/Master/UserMaster/UserMasterSearch"),
);
const UnitMasterMenu = React.lazy(
  () => import("./pages/Master/UnitMaster/UnitMasterMenu"),
);
const PalletMaster = React.lazy(
  () => import("./pages/Master/PalletMaster/PalletMaster"),
); //new added
const ReckMaster = React.lazy(
  () => import("./pages/Master/ReckMaster/ReckMaster"),
); //new added
const LocationMaster = React.lazy(
  () => import("./pages/Master/LocationMaster/LocationMaster"),
); //new added
const CheckList = React.lazy(
  () => import("./pages/Master/CheckList/CheckListSearch"),
); //new added
const CheckListGroup = React.lazy(
  () => import("./pages/Master/CheckListGroup/CheckListGroupSearch"),
); //new added
const ApprovalProcess = React.lazy(
  () => import("./pages/Master/ApprovalProcess/ApprovalProcess"),
);
const Materials = React.lazy(
  () => import("./pages/Master/MaterialMaster/MaterialMasterSearch"),
);
const MatCatMaster = React.lazy(
  () => import("./pages/Master/MatCategoryMaster/MatCatMaster"),
);
const SupplierSearch = React.lazy(
  () => import("./pages/Master/SuplierMaster/SupplierSearch"),
);
const CategoriesSearch = React.lazy(
  () => import("./pages/Master/Categories/CategoriesSearch"),
);
const StoreSearch = React.lazy(
  () => import("./pages/Master/Store/StoreSearch"),
);
const UomSearch = React.lazy(
  () => import("./pages/Master/UomMaster/UomMasterSearch"),
);
const CountrySearch = React.lazy(
  () => import("./pages/Master/CountryMaster/CountrySearch"),
);
const CurrencySearch = React.lazy(
  () => import("./pages/Master/CurrencyMaster/CurrencySearch"),
);
// Production
const DispatchEntry = React.lazy(
  () => import("./pages/Production/DispathEntry/DispathEntry"),
); //New Added
const DispatchSearch = React.lazy(
  () => import("./pages/Production/DispatchSearch/DispatchSearch"),
);
const ProductionEntrySearch = React.lazy(
  () => import("./pages/Production/ProductionEntrySeach/ProductionEntrySearch"),
);
const MaSearch = React.lazy(
  () => import("./pages/Production/MaSearch/MaSearch"),
);

const ProductionEntry = React.lazy(
  () => import("./pages/Production/ProductionEntry/ProductionEntry"),
); //new added
const OrderTransfer = React.lazy(
  () => import("./pages/Production/OrderTransfer/Dashboard"),
);
const QualitySearch = React.lazy(
  () => import("./pages/Production/QualitySearch/QualitySearch"),
);
const PaymentTermsForCo = React.lazy(
  () => import("./pages/Master/PaymentTermsForCO/PaymentTermsForCo"),
);
const DeliveryTermsForCo = React.lazy(
  () => import("./pages/Master/DeliveryTermsForCO/DeliveryTermsForCo"),
);
// const DiscountMaster = React.lazy(() => import('./pages/Master/DiscountMaster/DiscountMaster'));
const DiscountMaster = React.lazy(
  () =>
    import("./pages/Master/ApprovalDiscountMaster/ApprovalDiscount/ApprovalDiscount"),
);
const ViewDiscount = React.lazy(
  () =>
    import("./pages/Master/ApprovalDiscountMaster/ViewDiscount/ViewDiscount"),
);
const DiscountType = React.lazy(
  () => import("./pages/Master/DiscountTypeMaster/DiscountType"),
);
const ApprovalDiscount = React.lazy(
  () =>
    import("./pages/Master/ApprovalDiscountMaster/ApprovalReqForDiscountMaster/DiscountApproval"),
);
const PriceMaster = React.lazy(
  () => import("./pages/Master/PriceListMaster/PriceMaster/PriceMaster"),
);
const PriceRevision = React.lazy(
  () => import("./pages/Master/PriceListMaster/PriceRevision/PriceRevision"),
);
const ViewPriceList = React.lazy(
  () => import("./pages/Master/PriceListMaster/ViewPriceList/ViewPriceList"),
);

const PriceUpload = React.lazy(
  () => import("./pages/Master/PriceListMaster/PriceMaster/AddNewPrice"),
);
const ApprovalPriceMaster = React.lazy(
  () => import("./pages/Master/PriceListMaster/PriceApproval/PriceApproval"),
);
const AddDiscountMaster = React.lazy(
  () =>
    import("./pages/Master/RequestDiscountMaster/DiscountMaster/DiscountMaster"),
);
const PublishDiscount = React.lazy(
  () => import("./pages/Master/PublishDiscount/PublishDiscount"),
);

const OrderCheckList = React.lazy(
  () => import("./pages/Master/OrderCheckList/OrderCheckList"),
);
const KycDocuments = React.lazy(
  () => import("./pages/Master/KycDocuments/KycDocuments"),
);
const ReviewOrderDocuments = React.lazy(
  () => import("./pages/Master/ReviewOrderDocuments/ReviewOrderDocument"),
);
const PaymentTerms = React.lazy(
  () => import("./pages/Master/PaymentTerms/PaymentTerms"),
);
const DeliveryTermsMaster = React.lazy(
  () => import("./pages/Master/DelTerms/DeliveryTermsMaster.js"),
);
const SoHandling = React.lazy(
  () => import("./pages/Sales/SoHandling/SoHandling"),
);

//const DispatchEntrySearch= React.lazy(() => import('./pages/Production/DispatchEntrySearch/DispatchEntrySearch'));
// const FgSearch= React.lazy(() => import('./pages/Production/FgSearch/FgSearch'));
// const DispatchEntry= React.lazy(() => import('./pages/Production/DispatchEntry/DispatchEntry'));
// const ProductionDashboard= React.lazy(() => import('./pages/Production/OrderTransfer/Dashboard'));
// const AdviceSearch= React.lazy(() => import('./pages/Production/ManufacturingAdvice/AdviceSearch'));
// const ProductionEntry= React.lazy(() => import('./pages/Production/ManufacturingAdvice/ProductionEntry'));
// const Dispathentrynew= React.lazy(() => import('./pages/Production/DispathEntryNew/Dispathentrynew'));
// const MAentry= React.lazy(() => import('./pages/Production/DispathEntryNew/Dispathentrynew'));

// Gate Entry

const Purchasesearch = React.lazy(
  () => import("./pages/GateEntry/Purchaseinward/Purchasesearch"),
);
//const Salessearch= React.lazy(() => import('./pages/GateEntry/Sales/Salessearch'));
//const Scrapesearch= React.lazy(() => import('./pages/GateEntry/Scrape/Scrapesearch'));
const OfficeSearch = React.lazy(
  () => import("./pages/GateEntry/Officevehicle/OfficeSearch"),
);
const RGPSearch = React.lazy(() => import("./pages/GateEntry/RGP/RGPSearch"));
const WorkPermitSearch = React.lazy(
  () => import("./pages/GateEntry/WorkPermit/WorkPermitSearch"),
);
const CourierSearch = React.lazy(
  () => import("./pages/GateEntry/Courier/CourierSearch"),
);
const Fuelsearch = React.lazy(
  () => import("./pages/GateEntry/Fuel/Fuelsearch"),
);
const Dispatchsearch = React.lazy(
  () => import("./pages/GateEntry/Dispatch/DispatchSearch"),
);
const Scrapepass = React.lazy(
  () => import("./pages/GateEntry/Scrapepass/Scrapesearch"),
);
const Scrapesearch = React.lazy(
  () => import("./pages/GateEntry/Scrapepass/Scrapesearch"),
); //today new
const Personals = React.lazy(
  () => import("./pages/GateEntry/Personals/Personals"),
); //new Add
const WorkPermitEntrySearch = React.lazy(
  () => import("./pages/GateEntry/WorkPermitEntry/WorkPermitEntrySearch"),
);
const WorkPermitOutward = React.lazy(
  () => import("./pages/GateEntry/WorkPermitOutward/WorkPermitOutward"),
);

//Costing
const CostSheet = React.lazy(
  () => import("./pages/Costing/CostSheet/CostSheet"),
); //new
const DailyFG = React.lazy(() => import("./pages/Costing/DailyFG/DailyFG")); //new
const MaterialCost = React.lazy(
  () => import("./pages/Costing/MaterialCost/MaterialCost"),
); //new
const MaterialMaster = React.lazy(
  () => import("./pages/Costing/MaterialMaster/MaterialMaster"),
); //new
const MonthlyFG = React.lazy(
  () => import("./pages/Costing/MonthlyFG/MonthlyFG"),
); //new
const ProductionPlan = React.lazy(
  () => import("./pages/Costing/ProductionPlan/ProductionPlan"),
); //new

//Visitors
const AppointmentSearch = React.lazy(
  () => import("./pages/Visitors/Appointment/AppointmentSearch"),
);
const Foodsearch = React.lazy(
  () => import("./pages/Visitors/FoodSearch/Foodsearch"),
);
const VisitorMaster = React.lazy(
  () => import("./pages/Visitors/Masters/Masters"),
);

//Machine Maintenance
const Location = React.lazy(
  () => import("./pages/MachineMaintenance/LocationMaster/Location"),
);
const SubLocationSearch = React.lazy(
  () => import("./pages/MachineMaintenance/SubLocation/SubLocationSearch"),
);
const AssetCategory = React.lazy(
  () => import("./pages/MachineMaintenance/AssetCategory/AssetCategory"),
);
const AssetSubCatSearch = React.lazy(
  () => import("./pages/MachineMaintenance/AssetSubCat/AssetSubCatSearch"),
);
const AssetMasterSearch = React.lazy(
  () => import("./pages/MachineMaintenance/AssetMaster/AssetMasterSearch"),
);
const ComplaintSearch = React.lazy(
  () =>
    import("./pages/MachineMaintenance/BrakDownAndcomplaints/Complaints/ComplaintSearch"),
);

//FGStockManagement
// const  ReelDashboard= React.lazy(() => import('./pages/FGStockManagement/ReelDashboard/ReelDashboard'));
// const  SheetDashboard= React.lazy(() => import('./pages/FGStockManagement/SheetDashboard/SheetDashboard'));
// const  AgingDashboard= React.lazy(() => import('./pages/FGStockManagement/AgingDashboard/AgingDashboard'));
// const  AgingreelDashboard= React.lazy(() => import('./pages/FGStockManagement/AgingreelDashboard/AgingreelDashboard'));//new added
// const  fgDashboard= React.lazy(() => import('./pages/FGStockManagement/Dashboard/MainClass'));

// const  FGStock= React.lazy(() => import('./pages/FGStockManagement/FGStock/FGStock'));
// const  LoadPallet= React.lazy(() => import('./pages/FGStockManagement/LoadPallet/LoadPallet'));
// const  SearchPallet= React.lazy(() => import('./pages/FGStockManagement/SearchPallet/SearchPallet'));
// const  ReckSearch= React.lazy(() => import('./pages/FGStockManagement/ReckSearch/ReckSearch'));
// const  LoadReel= React.lazy(() => import('./pages/FGStockManagement/LoadReel/LoadReel'));
// const  SearchReel= React.lazy(() => import('./pages/FGStockManagement/SearchReel/SearchReel'));

//FGStockManagement
const ReelDashboard = React.lazy(
  () => import("./pages/FGStockManagement/ReelDashboard/ReelDashboard"),
);
const SheetDashboard = React.lazy(
  () => import("./pages/FGStockManagement/SheetDashboard/SheetDashboard"),
);
// const SheetDashboard = React.lazy(() => import('./pages/FGStockManagement/NewSheetDashBoard/SheetTemplate'));
const CustomerDashboard = React.lazy(
  () => import("./pages/FGStockManagement/CustomerDashBoard/CustomerDashboard"),
);
const RegionDashboard = React.lazy(
  () => import("./pages/FGStockManagement/RegionDashBoard/RegionDashBoard"),
);
const AgingDashboard = React.lazy(
  () => import("./pages/FGStockManagement/AgingDashboard/AgingDashboard"),
);
const AgingreelDashboard = React.lazy(
  () =>
    import("./pages/FGStockManagement/AgingreelDashboard/AgingreelDashboard"),
); //new added
const fgDashboard = React.lazy(
  () => import("./pages/FGStockManagement/Dashboard/MainClass"),
);

const FGStock = React.lazy(
  () => import("./pages/FGStockManagement/FGStock/FGStock"),
);
const LoadPallet = React.lazy(
  () => import("./pages/FGStockManagement/LoadPallet/LoadPallet"),
);
const SearchPallet = React.lazy(
  () => import("./pages/FGStockManagement/SearchPallet/SearchPallet"),
);
const ReckSearch = React.lazy(
  () => import("./pages/FGStockManagement/ReckSearch/ReckSearch"),
);
const LoadReel = React.lazy(
  () => import("./pages/FGStockManagement/LoadReel/LoadReel"),
);
const SearchReel = React.lazy(
  () => import("./pages/FGStockManagement/SearchReel/SearchReel"),
);

// MR GRN Common Components
const MaterialRequest = React.lazy(
  () => import("./pages/ProductionPages/MaterialRequest/MaterialRequestSearch"),
);
const PrItemAmendSearch = React.lazy(
  () => import("./pages/PurchasePages/MaterialPR/PrItemAmendSearch"),
);
const PurchaseRequest = React.lazy(
  () => import("./pages/PurchasePages/MaterialPR/MaterialRequestSearch"),
);
const GrnApproval = React.lazy(
  () => import("./pages/ProductionPages/GRNApproval/GateEntrySearch"),
);

// Purchase Components
const PoEntry = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/GeneratePo/PoEntry"),
);
const ServicePoEntry = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/ServicePo/ServicePoEntry"),
);
const JoPo = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/JobOrderPo/JoPoEntry"),
);
const POSearch = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/POSearch"),
);
const PoItemsSearch = React.lazy(
  () => import("./pages/PurchasePages/PoItemsSearch/PoItemsSearch"),
);
const TallyDownloadExcel = React.lazy(
  () => import("./pages/PurchasePages/PoTallyExcel/POSearch"),
);
const CeoPoSearch = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/CeoPoSearch"),
);

//
const PrView = React.lazy(
  () => import("./pages/PurchasePages/MaterialPR/MRview"),
);
const SrView = React.lazy(
  () => import("./pages/PurchasePages/ServicePr/SPRSearch"),
);
const PoView = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/PoViewSearch"),
);

// Common Components
const PrSearch = React.lazy(
  () => import("./pages/PurchasePages/PurchaseRequest/PurchaseRequestSearch"),
);
const PoEntryWiz = React.lazy(
  () => import("./pages/PurchasePages/PurchaseRequest/PoEntryWiz"),
);
const AmendPoEntryWiz = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/GeneratePo/AmendPoEntryWiz"),
);

const CeoPoEntryWiz = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/GeneratePo/CeoPoEntryWiz"),
);
const ServiceEntryWiz = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/ServicePo/ServiceEntryWiz"),
);
const AmendServiceWiz = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/ServicePo/AmendServiceWiz"),
);
const GrnEntrySearch = React.lazy(
  () => import("./pages/StoresPages/GrnEntriesSearch/GrnEntrySearch"),
);
const ServiceRequest = React.lazy(
  () => import("./pages/PurchasePages/ServicePr/ServiceRequestSearch"),
);
const JoPrSearch = React.lazy(
  () => import("./pages/PurchasePages/JobOrderPR/JoPRSearch"),
);
const CeoRequestSearch = React.lazy(
  () => import("./pages/PurchasePages/PurchaseRequest/CeoRequestSearch"),
);
const CeoReqSearchWiz = React.lazy(
  () => import("./pages/PurchasePages/PurchaseRequest/CeoReqSearchWiz"),
);
const MaterialWiz = React.lazy(
  () => import("./pages/PurchasePages/PurchaseRequest/MaterialWiz"),
);
// Accounts Components
const PurchaseSearch = React.lazy(
  () => import("./pages/Acounts/Invoice/PurchaseSearch"),
);
const AcoutsPurchase = React.lazy(
  () => import("./pages/Acounts/AccountsPurchase/PoSearch"),
);

// Store Component
const GrnEntry = React.lazy(
  () => import("./pages/StoresPages/GateEntryW/GateEntrySearch"),
);
const PoGateEntry = React.lazy(
  () => import("./pages/StoresPages/PoGateEntry/PoSearch"),
);
const GateSearch = React.lazy(
  () => import("./pages/StoresPages/GateEntry/GateEntrySearch"),
);
const StockInward = React.lazy(
  () => import("./pages/StoresPages/StockInward/StockInwardSearch"),
);
const StoresRequest = React.lazy(
  () => import("./pages/StoresPages/MaterialRequest/MaterialRequestSearch"),
);
const MaterialSearchStores = React.lazy(
  () => import("./pages/Master/MaterialMaster/MaterialMasterSearch"),
);
const DamagedGoods = React.lazy(
  () => import("./pages/StoresPages/DamagedGoods/DamagedGoodsSearch"),
);
const StockIssueSearch = React.lazy(
  () => import("./pages/StoresPages/MaterialIssueSearch/MaterialIssueSearch"),
);
const GrnSearch = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/GrnSearch/GrnSearch"),
);
const StockTransferSearch = React.lazy(
  () => import("./pages/StoresPages/StockTransfer/StockTransferSearch"),
);
const PurchaseGrnEntrySearch = React.lazy(
  () => import("./pages/StoresPages/GrnEntriesSearch/PurchaseGrnEntrySearch"),
);
const GrnInvoiceMapSearch = React.lazy(
  () => import("./pages/PurchasePages/PoSearch/GrnSearch/GrnInvoiceMapSearch"),
);

//Budget
const budgetMaster = React.lazy(
  () => import("./pages/Budget/BudgetMaster/BudgetMasterSearch"),
);
const budgetAmountMaster = React.lazy(
  () => import("./pages/Budget/BudgetAmountMaster/BudgetAmountSearch"),
);
const BudgetAmountView = React.lazy(
  () => import("./pages/Budget/BudgetAmountMaster/BudgetAmountView"),
);
const DashBoard = React.lazy(
  () => import("./pages/Budget/DashBoard/DashBoard"),
);
const DepHodDashboard = React.lazy(
  () => import("./pages/Budget/DashBoard/DepHodDashboard"),
);

const UnderMaintenance = React.lazy(
  () => import("./Components/UnderMaintenance"),
);

// const QueryAndSolution = React.lazy(() => import('./pages/QueryAndSolution/QueryAndSolution'));
const QueryAndSolution = React.lazy(
  () => import("./pages/QueryAndSolution/Wizard/ActivityWiz"),
);
const ProcessQuery = React.lazy(
  () => import("./pages/QueryAndSolution/ProcessQuery"),
);
const ProcessMasterQuery = React.lazy(
  () => import("./pages/QueryAndSolution/ProcessMasterQuery"),
);
const ProcessMasterSearch = React.lazy(
  () => import("./pages/QueryAndSolution/ProcessMasterSearch"),
);
const MenuMasterSearch = React.lazy(
  () => import("./pages/QueryAndSolution/MenuMaster/MenuMasterSearch"),
);

const SlidingMenu = React.lazy(
  () => import("./Components/SlidingMenu/SlidingMenu"),
);
const SlidingMenu2 = React.lazy(
  () => import("./Components/NewHomePage/Contacts"),
);

const ReleaseInfo = React.lazy(
  () => import("./pages/Release/ReleaseInformation"),
);
const ManageActivity = React.lazy(
  () => import("./pages/Master/ManageActivity/ManageActivity"),
);
const HomePage = React.lazy(() => import("./Components/NewHomePage/HomePage"));

const DcChellanJoSearch = React.lazy(
  () => import("./pages/DeliveryChellan/DcChellanJoSearch"),
);
const DelChellan = React.lazy(
  () => import("./pages/DeliveryChellan/DelChellan"),
);
const ApproveGatePass = React.lazy(
  () => import("./pages/DeliveryChellan/ApproveGatePass"),
);
const DcReturnApproval = React.lazy(
  () => import("./pages/DeliveryChellan/DcReturnApproval"),
);
const DcReturnBatchView = React.lazy(
  () => import("./pages/DeliveryChellan/DcReturnBatchView"),
);
const DispatchForm = React.lazy(
  () => import("./pages/DeliveryChellan/DispatchForm"),
);

// Production

const JumboRollSearch = React.lazy(
  () => import("./pages/Production/JumboRoll/JumboRollSearch"),
);
const JumboEntry = React.lazy(
  () => import("./pages/Production/JumboRoll/JumboEntry"),
);
const JumboMapping = React.lazy(
  () => import("./pages/Production/JumboRoll/JumboMapping"),
);
const DcChellanPreview = React.lazy(
  () => import("./pages/DeliveryChellan/DcChellanPreview"),
);
const MigrateMa = React.lazy(() => import("./pages/Production/MigrateMa.js"));

const ProductiveMaster = React.lazy(
  () => import("./pages/Master/Productivity/ProductiveSearch.js"),
);
const ProductiveEntry = React.lazy(
  () =>
    import("./pages/Master/Productivity/ProductiveEntry/ProductiveEntry.js"),
);

const ChildProductionAssigning = React.lazy(
  () => import("./pages/Master/Productivity/ChildProductionAssigning.js"),
);
const PlanReportSearch = React.lazy(
  () => import("./pages/Master/Productivity/PlanReportSearch.js"),
);

const MixMAAssigning = React.lazy(
  () => import("./pages/Master/Productivity/MixMAAssigning.js"),
);
const JumboCreateAndMapSearch = React.lazy(
  () => import("./pages/Master/Productivity/JumboSearch.js"),
);
const JbSearch = React.lazy(
  () => import("./pages/Master/Productivity/JbSearch.js"),
);

const ManageRoll = React.lazy(
  () => import("./pages/Master/Productivity/ManageRoll.js"),
);

// production Qc
const ViewRollMapping = React.lazy(
  () => import("./pages/Master/Productivity/ViewRollMapping.js"),
);
const RollQCDetails = React.lazy(
  () => import("./pages/Master/Productivity/ManageRollQcOld.js"),
);
const ManageHoldRolls = React.lazy(
  () => import("./pages/Master/Productivity/HoldRolls.js"),
);
const ManageRollRework = React.lazy(
  () => import("./pages/Master/Productivity/RollRework.js"),
);
const RollReworkQc = React.lazy(
  () => import("./pages/Master/Productivity/RollReworkQc.js"),
);
const ManageHoldReels = React.lazy(
  () => import("./pages/Master/Productivity/ManageHoldReels.js"),
);
const ReleaseRoll = React.lazy(
  () => import("./pages/Master/Productivity/ReleaseRoll.js"),
);

const JumboCreateAndMapEntry = React.lazy(
  () => import("./pages/Master/Productivity/JumboCreateAndMapEntry.js"),
);
const JumboCreateAndMapView = React.lazy(
  () => import("./pages/Master/Productivity/JumboCreateAndMapView.js"),
);

const ViewProduction = React.lazy(
  () => import("./pages/Master/Productivity/ViewProduction.js"),
);
const CreateRoll = React.lazy(
  () => import("./pages/Master/Productivity/CreateRoll.js"),
);
const MapMAtoRoll = React.lazy(
  () => import("./pages/Master/Productivity/MapMAtoRoll.js"),
);
const ScheduleProduction = React.lazy(
  () => import("./pages/Master/Productivity/Production/ScheduleProductionNew"),
);
const ManageBatches = React.lazy(
  () => import("./pages/Master/Productivity/ManageBatches.js"),
);
const RewindingProduction = React.lazy(
  () => import("./pages/Master/Productivity/Rollreworkmodule.js"),
);

const BookChildReel = React.lazy(
  () => import("./pages/Master/Productivity/BookChildReel.js"),
);
const ReassignRejectedJumbo = React.lazy(
  () => import("./pages/Master/Productivity/ReassignRejectedJumbo.js"),
);
const ReelQc = React.lazy(
  () => import("./pages/Master/Productivity/ReelQc.js"),
);
const ReelFinishing = React.lazy(
  () => import("./pages/Master/Productivity/ReelFinishing.js"),
);
const ReelFGHandling = React.lazy(
  () => import("./pages/Master/Productivity/ReelFGHandling.js"),
);
const PlanRewind = React.lazy(
  () => import("./pages/Master/Productivity/PlanRewind.js"),
);
const MarkFGReelZone = React.lazy(
  () => import("./pages/Master/Productivity/MarkFGReelZone.js"),
);

const PrintReelSticker = React.lazy(
  () => import("./pages/Master/Productivity/PrintReelSticker.js"),
);

// conversion
const ScheduleConversion = React.lazy(
  () => import("./pages/Master/Productivity/ScheduleConversion.js"),
);

const AssignCutterMachine = React.lazy(
  () => import("./pages/Master/Productivity/AssignCutterMachine.js"),
);
const CutterMachineConversion = React.lazy(
  () => import("./pages/Master/Productivity/CutterMachineConversion.js"),
);
const SheetFinishing = React.lazy(
  () => import("./pages/Master/Productivity/SheetFinishing.js"),
);
const CutterJobEntry = React.lazy(
  () => import("./pages/Master/Productivity/CutterJobEntry.js"),
);
const FinishedGoodsBarcodes = React.lazy(
  () => import("./pages/Master/Productivity/FinishedGoodsBarcodes.js"),
);
const PalletLoadStaging = React.lazy(
  () => import("./pages/Master/Productivity/PalletLoadStaging.js"),
);
const MarkFGLocation = React.lazy(
  () => import("./pages/Master/Productivity/MarkFGLocation.js"),
);
const MoveToLocation = React.lazy(
  () => import("./pages/Master/Productivity/MoveToLocation.js"),
);
const ChildReelQualityCheck = React.lazy(
  () => import("./pages/Master/Productivity/ChildReelQualityCheck.js"),
);
const CutterJobQC = React.lazy(
  () => import("./pages/Master/Productivity/CutterJobQC.js"),
);
const PalletRoutingStage = React.lazy(
  () => import("./pages/Master/Productivity/PalletRoutingStage.js"),
);
const ViewPalletStore = React.lazy(
  () => import("./pages/Master/Productivity/ViewPalletStore.js"),
);
const StockLotRewindPanel = React.lazy(
  () => import("./pages/Master/Productivity/StockLotRewindPanel.js"),
);

const MarkSLToFG = React.lazy(
  () => import("./pages/Master/Productivity/MarkSLToFG.js"),
);
const MoveSLtoFG = React.lazy(
  () => import("./pages/Master/Productivity/MoveSLtoFG.js"),
);

const MoveLoadToFg = React.lazy(
  () => import("./pages/Master/Productivity/MoveLoadToFG.js"),
);

const TransferOrder = React.lazy(
  () => import("./pages/FGStockManagement/TransferOrder/TransferOrder.js"),
);
const ApproveTransferOrder = React.lazy(
  () =>
    import("./pages/FGStockManagement/TransferOrder/ApproveOrder/ApproveOrder.js"),
);

const ManageMa = React.lazy(
  () => import("./pages/Master/Productivity/ManageMa.js"),
);
const CreateMa = React.lazy(
  () => import("./pages/Master/Productivity/CreateMa.js"),
);

// Quality
const ManageCR = React.lazy(
  () => import("./pages/Master/Productivity/ManageCR.js"),
);
const GradeTransfer = React.lazy(
  () => import("./pages/Master/Productivity/GradeTransfer.js"),
);
const ApproveGradeTransfer = React.lazy(
  () => import("./pages/Master/Productivity/ApproveGradeTransfer.js"),
);
const SheetOrder = React.lazy(
  () => import("./pages/Master/Productivity/SheetOrder.js"),
);
const SheetStocklot = React.lazy(
  () => import("./pages/Master/Productivity/SheetStocklot.js"),
);
const SalesReturnStock = React.lazy(
  () => import("./pages/Master/Productivity/SalesReturnStock.js"),
);

// FGstockNew

const FgStockMaster = React.lazy(
  () => import("./pages/FGStockManagement/FGStock/FGStockSearch.js"),
);
const checkoutFgStock = React.lazy(
  () => import("./pages/FGStockManagement/FGStock/CheckOutFgStock.js"),
);
const TrackOrder = React.lazy(
  () => import("./pages/FGStockManagement/FGStock/TrackOrder.js"),
);

// Dispatch Screens

const ScheduleDispatch = React.lazy(
  () => import("./pages/Dispatch/ScheduleDispatch/ScheduleDispatch.js"),
);
const ViewDispatch = React.lazy(
  () => import("./pages/Dispatch/ScheduleDispatch/ScheduledItemsView.js"),
);
const BookVehicle = React.lazy(
  () => import("./pages/Dispatch/BookVehicle/BookVehicle.js"),
);
const GateEntry = React.lazy(
  () => import("./pages/Dispatch/BookVehicle/GateEntry/GateEntry.js"),
);
const LoadingVehicle = React.lazy(
  () => import("./pages/Dispatch/LoadingVehicle/LoadVehicle.js"),
);
const PrepareDc = React.lazy(
  () => import("./pages/Dispatch/PrepareDc/PrepareDc.js"),
);

export default [
  <Route path="/unitMenu" exact component={UnitMenu} />,

  <Route path="/productionMaster" exact component={ProductiveMaster} />,
  <Route path="/maProductionEntry" exact component={ProductiveEntry} />,

  <Route path="/jumbocreate" exact component={JumboCreateAndMapSearch} />,
  <Route path="/createRoll" exact component={JumboCreateAndMapSearch} />,
  <Route path="/jumbocreateTest" exact component={JbSearch} />,
  <Route path="/manageroll" exact component={ManageRoll} />,
  <Route path="/releaseroll" exact component={ReleaseRoll} />,
  <Route path="/production/migrate" exact component={MigrateMa} />,
  // QC handling
  <Route path="/ViewRollMapping" exact component={ViewRollMapping} />,
  <Route path="/ManageRollQc" exact component={RollQCDetails} />,
  <Route path="/ManageHoldRolls" exact component={RollQCDetails} />,
  //  <Route path='/rollrework' exact component={ManageRollRework} />,
  <Route path="/rollrework" exact component={JumboCreateAndMapSearch} />,
  <Route path="/rollreworkqc" exact component={RollQCDetails} />,
  //  <Route path='/ManageHoldReels' exact component={ManageHoldReels} />,
  <Route path="/ManageHoldReels" exact component={ReelQc} />,

  <Route
    path="/ChildReelAssignProd"
    exact
    component={ChildProductionAssigning}
  />,
  <Route path="/Plan/PlanReport" exact component={PlanReportSearch} />,
  <Route path="/MixMAAssignProd" exact component={MixMAAssigning} />,
  <Route path="/jumboCreateAndMap" exact component={JumboCreateAndMapEntry} />,
  <Route
    path="/jumboCreateAndMapView"
    exact
    component={JumboCreateAndMapView}
  />,
  <Route path="/viewProdjumbobyDate" exact component={ScheduleProduction} />, // scheduleprod
  <Route path="/scheduleProduction" exact component={ScheduleProduction} />,
  <Route path="/manageBatches" exact component={ManageBatches} />,
  //  <Route path='/rewindProd' exact component={RewindingProduction} />,
  <Route path="/rewindProd" exact component={JumboCreateAndMapSearch} />,
  <Route path="/bookChildReel" exact component={BookChildReel} />,
  <Route path="/reelQc" exact component={ReelQc} />,
  <Route path="/reelFinishing" exact component={ReelFinishing} />,
  <Route path="/reelFGHandling" exact component={ReelFGHandling} />,
  //  <Route path='/planrewind' exact component={PlanRewind} />,
  <Route path="/planrewind" exact component={JumboCreateAndMapSearch} />,
  //  <Route path='/createRoll' exact component={CreateRoll} />,
  //  <Route path='/mapMAtoRoll' exact component={MapMAtoRoll} />,

  <Route path="/mapMAtoRoll" exact component={JumboCreateAndMapSearch} />,
  <Route path="/markFGReelZone" exact component={MarkFGReelZone} />,
  <Route path="/printreelsticker" exact component={PrintReelSticker} />,

  // conversion
  <Route path="/scheduleConversion" exact component={ScheduleConversion} />,

  <Route path="/reAssignMa" exact component={ReassignRejectedJumbo} />,
  <Route path="/cutterMc" exact component={AssignCutterMachine} />,
  <Route
    path="/cutterMcConversion"
    exact
    component={CutterMachineConversion}
  />,
  <Route path="/sheetFinishing" exact component={SheetFinishing} />,

  <Route path="/cutterJob" exact component={CutterJobEntry} />,
  <Route path="/finishedGoods" exact component={FinishedGoodsBarcodes} />,
  <Route path="/palletStaging" exact component={PalletLoadStaging} />,
  <Route path="/markFgLocation" exact component={MarkFGLocation} />,
  <Route path="/moveToLocation" exact component={MoveToLocation} />,
  <Route path="/sheetStocklot" exact component={SheetStocklot} />,
  <Route path="/salesReturnStock" exact component={SalesReturnStock} />,

  // Quality
  <Route path="/manageCR" exact component={ManageCR} />,
  <Route path="/gradetransfer" exact component={GradeTransfer} />,
  <Route path="/approveGT" exact component={ApproveGradeTransfer} />,
  <Route path="/sheetOrder" exact component={SheetOrder} />,

  <Route path="/manageMa" exact component={ManageMa} />,
  <Route path="/createMa" exact component={CreateMa} />,

  <Route path="/childQcCheck" exact component={ChildReelQualityCheck} />,
  <Route path="/jobQcCheck" exact component={CutterJobQC} />,
  <Route path="/palletRouting" exact component={PalletRoutingStage} />,
  <Route path="/viewPallet" exact component={ViewPalletStore} />,
  <Route path="/stockLotRewind" exact component={StockLotRewindPanel} />,
  <Route path="/markSLToFG" exact component={MarkSLToFG} />,
  <Route path="/moveSLToFG" exact component={MoveSLtoFG} />,
  <Route path="/moveLoadToFG" exact component={MoveLoadToFg} />,

  <Route path="/fgstockMaster" exact component={FgStockMaster} />,
  <Route path="/checkoutFgStock" exact component={checkoutFgStock} />,
  <Route path="/trackOrder" exact component={TrackOrder} />,

  <Route path="/fgstock/transferorder" exact component={TransferOrder} />,
  <Route
    path="/fgstock/approvetransferorder"
    exact
    component={ApproveTransferOrder}
  />,

  <Route path="/returnApprove" exact component={DcReturnApproval} />,
  <Route path="/ViewDcreturn" exact component={DcReturnBatchView} />,
  <Route path="/rgbDispatchEntry" exact component={DispatchForm} />,
  <Route path="/production/jumboMapping" exact component={JumboMapping} />,
  <Route path="/chellanPreView" exact component={DcChellanPreview} />,

  <Route path="/production/jumbo" exact component={JumboRollSearch} />,
  <Route path="/production/jumboEntry" exact component={JumboEntry} />,

  <Route path="/login" exact component={Login} />,
  <Route path="/modules" exact component={Modules} />,
  <Route path="/underMaintenance" exact component={UnderMaintenance} />,
  // <Route path='/processModule' exact component={SlidingMenu} /> ,
  <Route path="/gatePass" exact component={ApproveGatePass} />,
  <Route path="/processModule" exact component={SlidingMenu2} />,
  <Route path="/released" exact component={ReleaseInfo} />,
  <Route path="/homePage" exact component={HomePage} />,
  <Route path="/common/DcJoEntry" exact component={DelChellan} />,

  <Route path="/master/manageActivity" exact component={ManageActivity} />,
  <Route path="/process/querySolutions" exact component={QueryAndSolution} />,

  <Route path="/common/Dc" exact component={DcChellanJoSearch} />,
  <Route path="/common/NonDc" exact component={DcChellanJoSearch} />,
  // <Route path='/FunctionMaster' exact component={ProcessQuery}/>,
  <Route path="/ProcessMaster" exact component={ProcessMasterQuery} />,
  <Route path="/processSearch" exact component={ProcessMasterSearch} />,
  <Route path="/Activityearch" exact component={MenuMasterSearch} />,
  // //Sales
  // // <Route path='/sales/unprocessed' exact component={UnProcessed}/>,
  // // <Route path='/sales' exact component={Dashboard}/>,
  // // <Route path='/sales/order' exact component={OrderSearch}/>,
  // // <Route path='/sales/newOrder' exact component={AddOrder}/>,

  // //Sales
  // <Route path='/sales/unprocessed' exact component={UnProcessed} />,
  // /*  <Route path='/sales' exact component={Dashboard}/>, */
  // <Route path='/sales/order' exact component={OrderSearch} />,
  // <Route path='/sales/newOrder' exact component={AddOrder} />,
  // <Route path='/sales/orderItems' exact component={OrderItem} />,
  // <Route path='/sales/customerOrder' exact component={CoSearch} />,
  // <Route path='/sales/customerOrderItem' exact component={CoDetail} />,
  // <Route path='/sales/reviewOrder' exact component={ReviewOrder} />,
  // <Route path='/sales/orderApproval' exact component={ApproveOrder} />,
  // <Route path='/sales/confirmOrder' exact component={ConfirmOrder} />,
  // <Route path='/sales/sendToProduction' exact component={STPSearch} />,

  //Sales
  <Route path="/sales/unprocessed" exact component={UnProcessed} />,
  <Route path="/sales/order" exact component={OrderSearch} />,
  <Route path="/sales/newOrder" exact component={AddOrder} />,
  <Route path="/sales/orderItems" exact component={OrderItem} />,
  <Route path="/sales/customerOrder" exact component={CoSearch} />,
  <Route path="/sales/customerOrderItem" exact component={CoDetail} />,
  <Route path="/sales/reviewOrder" exact component={ReviewOrder} />,
  <Route path="/sales/orderApproval" exact component={ApproveOrder} />,
  <Route path="/sales/confirmOrder" exact component={ConfirmOrder} />,
  <Route path="/sales/sendToProduction" exact component={STPSearch} />,
  <Route path="/sales/approveKYC" exact component={approveKyc} />,
  <Route path="/sales/viewOrders" exact component={ViewOrders} />,

  //INVOICE invoice
  <Route path="/sales/addNewInvoice" exact component={AddNewInvoice} />,
  <Route path="/sales/searchInvoice" exact component={InvoiceSearch} />,
  <Route path="/sales/approveInvoice" exact component={ApproveInvoice} />,
  <Route path="/sales/manualInvoice" exact component={ManualInvoice} />,
  <Route path="/sales/trackOrderInvoice" exact component={TrackOrderInvoice} />,

  // Master
  <Route path="/master/customer" exact component={CustomerMaster} />,
  <Route
    path="/master/customerMapping"
    exact
    component={CustomerMasterMapping}
  />,
  <Route path="/master/region" exact component={RegionMaster} />,
  <Route path="/master/product" exact component={ProductMaster} />,
  <Route path="/master/productprize" exact component={ProductPrizeList} />,
  <Route path="/master/approval" exact component={ApprovalSearch} />,
  <Route path="/master/unitMaster" exact component={UnitMasterMenu} />,
  <Route path="/master/department" exact component={DepMasterSearch} />,
  <Route path="/master/role" exact component={RoleSearch} />,
  <Route path="/master/user" exact component={UserMasterSearch} />,
  <Route path="/master/palletMaster" exact component={PalletMaster} />, //new added
  <Route path="/master/reckMaster" exact component={ReckMaster} />, //new added
  <Route path="/master/locationMaster" exact component={LocationMaster} />, //new added
  <Route path="/master/checkList" exact component={CheckList} />,
  <Route path="/master/checkListGroup" exact component={CheckListGroup} />,
  <Route path="/masters/approvals" exact component={ApprovalProcess} />,
  <Route path="/masters/materials" exact component={Materials} />,
  <Route path="/masters/materialsCat" exact component={MatCatMaster} />,
  <Route path="/masters/supplierMaster" exact component={SupplierSearch} />,
  <Route path="/master/CatMaster" exact component={CategoriesSearch} />,
  <Route path="/master/store" exact component={StoreSearch} />,
  <Route path="/master/UOM" exact component={UomSearch} />,
  <Route path="/master/country" exact component={CountrySearch} />,
  <Route path="/master/currency" exact component={CurrencySearch} />,
  <Route
    path="/master/paymentTermsForCo"
    exact
    component={PaymentTermsForCo}
  />,
  <Route
    path="/master/deliveryTermsForCo"
    exact
    component={DeliveryTermsForCo}
  />,

  <Route path="/master/orderCheckList" exact component={OrderCheckList} />,
  <Route path="/master/kycDocuments" exact component={KycDocuments} />,
  <Route
    path="/master/reviewOrderDocs"
    exact
    component={ReviewOrderDocuments}
  />,
  <Route path="/master/paymentTerms" exact component={PaymentTerms} />,
  <Route path="/master/deliveryTerms" exact component={DeliveryTermsMaster} />,

  <Route path="/master/discountType" exact component={DiscountType} />,
  <Route path="/master/approvalDiscount" exact component={ApprovalDiscount} />,
  <Route path="/master/discountMaster" exact component={AddDiscountMaster} />,
  <Route path="/master/priceMaster" exact component={PriceMaster} />,
  <Route path="/master/revisionPrice" exact component={PriceRevision} />,
  <Route path="/master/viewPrice" exact component={ViewPriceList} />,
  <Route path="/master/priceUpload" exact component={PriceUpload} />,
  <Route path="/master/approvalPrice" exact component={ApprovalPriceMaster} />,
  <Route path="/master/requestDiscount" exact component={DiscountMaster} />,
  <Route path="/master/viewDiscount" exact component={ViewDiscount} />,
  <Route path="/master/publishDiscount" exact component={PublishDiscount} />,
  <Route path="/sales/soHandling" exact component={SoHandling} />,

  // Production
  <Route path="/production/dispatchentry" exact component={DispatchEntry} />, //new added
  <Route path="/production/dispatchsearch" exact component={DispatchSearch} />,
  <Route
    path="/production/productionentrySearch"
    exact
    component={ProductionEntrySearch}
  />,
  <Route path="/production/maSearch" exact component={MaSearch} />,
  <Route
    path="/production/productionentry"
    exact
    component={ProductionEntry}
  />, //new added

  <Route path="/production/ordertransfer" exact component={OrderTransfer} />,
  <Route path="/production/qualitysearch" exact component={QualitySearch} />,
  <Route path="/production/storesRequest" exact component={MaterialRequest} />,

  // <Route path='/production/fgSearch' exact component={FgSearch}/>,
  // <Route path='/production/dispatchEntry' exact component={DispatchEntry}/>,
  // <Route path='/production/orderTransfer' exact component={ProductionDashboard}/>,
  // <Route path='/production/manufacturingAdvice' exact component={AdviceSearch}/>,
  // <Route path='/production/productionEntry' exact component={ProductionEntry}/>,
  // <Route path='/production/Dispathentrynew' exact component={Dispathentrynew}/>,
  //<Route path='/production/DispatchEntrySearch' exact component={DispatchEntrySearch}/>,
  //<Route path='/production/Dispathentrynewbb' exact component={MAentry}/>,

  // Gate Entry
  <Route path="/gateentry/Purchaseinward" exact component={Purchasesearch} />,
  // <Route path='/gateentry/Sales' exact component={Salessearch}/>,
  //<Route path='/gateentry/Scrape' exact component={Scrapesearch}/>,
  <Route path="/gateentry/Officevehicle" exact component={OfficeSearch} />,
  <Route path="/gateentry/RGP" exact component={RGPSearch} />,
  <Route path="/gateentry/workpermit" exact component={WorkPermitSearch} />,
  <Route path="/gateentry/courier" exact component={CourierSearch} />,
  <Route path="/gateentry/fuel" exact component={Fuelsearch} />,
  <Route path="/gateentry/dispatch" exact component={Dispatchsearch} />,
  <Route path="/gateentry/Scrapepass" exact component={Scrapesearch} />,
  <Route path="/gateentry/Personals" exact component={Personals} />, //new Add
  <Route
    path="/gateentry/workPermitEntry"
    exact
    component={WorkPermitEntrySearch}
  />, //new Add

  <Route
    path="/gateentry/workPermitOutward"
    exact
    component={WorkPermitOutward}
  />, //new Add

  //costing
  <Route path="/costing/costsheet" exact component={CostSheet} />, //new
  <Route path="/costing/dailyfg" exact component={DailyFG} />, //new
  <Route path="/costing/materialcost" exact component={MaterialCost} />, //new
  <Route path="/costing/materialmaster" exact component={MaterialMaster} />, //new
  <Route path="/costing/monthlyfg" exact component={MonthlyFG} />, //new
  <Route path="/costing/productionplan" exact component={ProductionPlan} />, //new

  // Visitors

  <Route path="/visitors/appointment" exact component={AppointmentSearch} />,
  <Route path="/visitors/foodsearch" exact component={Foodsearch} />,
  <Route path="/visitors/masters" exact component={VisitorMaster} />,

  // Machine Maintenance
  <Route path="/maintenance/location" exact component={Location} />,
  <Route path="/maintenance/subLocation" exact component={SubLocationSearch} />,
  <Route path="/maintenance/assetCategory" exact component={AssetCategory} />,
  <Route
    path="/maintenance/assetSubCategory"
    exact
    component={AssetSubCatSearch}
  />,
  <Route path="/maintenance/assetMaster" exact component={AssetMasterSearch} />,
  <Route path="/maintenance/Complaints" exact component={ComplaintSearch} />,

  //FG STock

  //  <Route path='/fgstock/reeldashboard' exact component={ReelDashboard}/>,
  // <Route path='/fgstock/sheetdashboard' exact component={SheetDashboard}/>,
  //  <Route path='/fgstock/agingdashboard' exact component={AgingDashboard}/>,
  //  <Route path='/fgstock/agingdreeldashboard' exact component={AgingreelDashboard}/>,
  // <Route path='/fgstock/dashboard' exact component={fgDashboard}/>,
  //  <Route path='/fgstock/FGStock' exact component={FGStock}/>,
  // <Route path='/fgstock/loadpallet' exact component={LoadPallet}/>,
  // <Route path='/fgstock/searchpallet' exact component={SearchPallet}/>,
  // <Route path='/fgstock/recksearch' exact component={ReckSearch}/>,

  // <Route path='/fgstock/loadreel' exact component={LoadReel}/>,
  // <Route path='/fgstock/Searchreel' exact component={SearchReel}/>,

  <Route path="/fgstock/reeldashboard" exact component={ReelDashboard} />,
  // <Route path='/fgstock/sheetdashboard' exact component={SheetDashboard} />,
  <Route path="/fgstock/sheetdashboard" exact component={SheetDashboard} />,
  <Route
    path="/fgstock/customerDashboard"
    exact
    component={CustomerDashboard}
  />,
  <Route path="/fgstock/regionDashboard" exact component={RegionDashboard} />,
  <Route path="/fgstock/agingdashboard" exact component={AgingDashboard} />,
  <Route
    path="/fgstock/agingdreeldashboard"
    exact
    component={AgingreelDashboard}
  />, //new added
  <Route path="/fgstock/dashboard" exact component={fgDashboard} />,
  <Route path="/fgstock/FGStock" exact component={FGStock} />,
  <Route path="/fgstock/loadpallet" exact component={LoadPallet} />,
  <Route path="/fgstock/searchpallet" exact component={SearchPallet} />,
  <Route path="/fgstock/recksearch" exact component={ReckSearch} />,

  <Route path="/fgstock/loadreel" exact component={LoadReel} />,
  <Route path="/fgstock/Searchreel" exact component={SearchReel} />,

  // MR GRN Common Components
  <Route path="/common/storesRequest" exact component={MaterialRequest} />,
  <Route path="/common/amendItems" exact component={PrItemAmendSearch} />,
  <Route path="/common/materialpr" exact component={PurchaseRequest} />,
  <Route path="/common/grnApproval" exact component={GrnApproval} />,

  // Purchase Components
  <Route path="/purchase/poentry" exact component={PoEntry} />,
  <Route path="/purchase/ServicePoEntry" exact component={ServicePoEntry} />,
  <Route path="/purchase/joPo" exact component={JoPo} />,
  <Route path="/purchase/posearch" exact component={POSearch} />,
  <Route path="/purchase/Ceoposearch" exact component={CeoPoSearch} />,
  <Route path="/purchase/poitemssearch" exact component={PoItemsSearch} />,
  <Route
    path="/purchase/poTallyDownload"
    exact
    component={TallyDownloadExcel}
  />,

  //  Common Components
  <Route path="/purchase/matprsearch" exact component={PrSearch} />,
  <Route path="/purchase/prEntry" exact component={MaterialWiz} />,
  <Route path="/purchase/poEntryWiz" exact component={PoEntryWiz} />,
  <Route path="/purchase/amendPoEntryWiz" exact component={AmendPoEntryWiz} />,
  <Route path="/purchase/ceoPoEntryWiz" exact component={CeoPoEntryWiz} />,
  <Route
    path="/purchase/servicePoEntryWiz"
    exact
    component={ServiceEntryWiz}
  />,
  <Route
    path="/purchase/amendservicePoEntryWiz"
    exact
    component={AmendServiceWiz}
  />,
  <Route path="/purchase/ceoMatprsearch" exact component={CeoRequestSearch} />,

  //<Route path='/purchase/ceoMatprsearch' exact component={CeoReqSearchWiz} />,
  <Route path="/purchase/serviceprsearch" exact component={PrSearch} />,
  <Route path="/purchase/serviceprEntry" exact component={MaterialWiz} />,
  <Route path="/purchase/ceoMatprEntry" exact component={MaterialWiz} />,
  <Route path="/purchase/grnEntrySearch" exact component={GrnEntrySearch} />,

  // Accounts Components
  <Route path="/accounts/invoiceSearch" exact component={PurchaseSearch} />,
  <Route path="/accounts/accountPurchase" exact component={AcoutsPurchase} />,

  // Stores
  <Route path="/stores/grnentry" exact component={GrnEntry} />,
  <Route path="/stores/poGateEntry" exact component={PoGateEntry} />,
  <Route path="/stores/grnitems" exact component={GateSearch} />,
  <Route path="/stores/inward" exact component={StockInward} />,
  <Route path="/stores/materialreq1" exact component={StoresRequest} />,
  <Route
    path="/stores/materialsearch"
    exact
    component={MaterialSearchStores}
  />,
  <Route path="/stores/damagegoods" exact component={DamagedGoods} />,
  <Route
    path="/stores/materialIssueSearch"
    component={StockIssueSearch}
  ></Route>,
  <Route path="/stores/GrnSearch" exact component={GrnSearch} />,
  <Route path="/stores/GrnInvoiceMap" exact component={GrnInvoiceMapSearch} />,

  <Route
    path="/stores/PurchaseGrnEntry"
    exact
    component={PurchaseGrnEntrySearch}
  />,

  //Store Common Components
  <Route path="/stores/grnEntrySearch" exact component={GrnEntrySearch} />,
  <Route path="/common/servicepr" exact component={ServiceRequest} />,
  <Route path="/common/joPr" exact component={JoPrSearch} />,

  <Route path="/view/matPr" exact component={PrView} />,
  <Route path="/view/servicepr" exact component={SrView} />,
  <Route path="/view/po" exact component={PoView} />,
  <Route path="/stores/stockTransfer" exact component={StockTransferSearch} />,

  //Budget
  <Route path="/budgetMaster" exact component={budgetMaster} />,
  <Route path="/budgetAmount" exact component={budgetAmountMaster} />,
  <Route path="/budgetAmountView" exact component={BudgetAmountView} />,
  <Route path="/budgetDashBoard" exact component={DashBoard} />,
  <Route path="/budgetDepDashBoard" exact component={DepHodDashboard} />,

  // Dispatch

  <Route
    path="/dispatch/scheduledispatch"
    exact
    component={ScheduleDispatch}
  />,
  <Route path="/dispatch/viewdispatch" exact component={ViewDispatch} />,
  <Route path="/dispatch/bookvechicle" exact component={BookVehicle} />,
  <Route path="/dispatch/gateentry" exact component={GateEntry} />,
  <Route path="/dispatch/loadingvehicle" exact component={LoadingVehicle} />,
  <Route path="/dispatch/preparedc" exact component={PrepareDc} />,
];
